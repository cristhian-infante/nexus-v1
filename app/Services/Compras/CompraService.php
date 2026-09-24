<?php

namespace App\Services\Compras;

use App\Models\Compra;
use App\Models\CompraItem;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\TipoCambio;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CompraService
{
    // =========================================================
    //  LECTURA — datos para formularios
    // =========================================================

    /**
     * Todo lo que necesita el formulario de Create/Edit.
     * Pasa $compra en modo edición para no excluir sus propios equipos
     * de la lista de "equipos disponibles".
     */
    public function datosParaFormulario(?Compra $compra = null): array
    {
        return [
            'tiposCambio'        => $this->tiposCambio(),
            'equiposDisponibles' => $this->equiposDisponibles($compra),
            'empresas'           => $this->empresas(),
        ];
    }

    private function tiposCambio()
    {
        return TipoCambio::where('estado', true)
            ->latest('fecha')
            ->limit(30)
            ->get()
            ->map(fn ($t) => [
                'id'    => $t->id,
                'label' => "{$t->fecha} — C: {$t->compra} / V: {$t->venta}",
            ]);
    }

    private function equiposDisponibles(?Compra $compra = null)
    {
        $equiposOcupados = CompraItem::query()
            ->when($compra, function ($query) use ($compra) {
                $query->where('compra_id', '!=', $compra->id);
            })
            ->pluck('equipo_id')
            ->unique();

        return Equipo::query()
            ->with([
                'modelo:id,nombre,fabricante_id',
                'modelo.fabricante:id,nombre',
            ])
            ->select(
                'id',
                'etiqueta',
                'numero_serie',
                'modelo_id',
                'empresa_id'
            )
            ->whereNotIn('id', $equiposOcupados)
            ->orderBy('etiqueta')
            ->get()
            ->map(fn ($e) => [
                'id' => $e->id,
                'label' => $e->etiqueta,
                'sublabel' => trim(
                    implode(
                        ' · ',
                        array_filter([
                            $e->modelo?->fabricante?->nombre,
                            $e->modelo?->nombre,
                        ])
                    )
                ),
                'serie' => $e->numero_serie,
                'empresa_id' => $e->empresa_id,
                'modelo_id' => $e->modelo_id,
            ]);
    }

    private function empresas()
    {
        return Empresa::select('id', 'razon_social')
            ->orderBy('razon_social')
            ->get()
            ->map(fn ($e) => [
                'id'    => $e->id,
                'label' => $e->razon_social,
            ]);
    }

    // =========================================================
    //  ESCRITURA — crear / actualizar
    // =========================================================

    /**
     * Crea una compra con sus items y sus URLs de documentos.
     */
    public function crear(array $datos, int $usuarioId): Compra
    {
        $this->validarItems($datos);

        return DB::transaction(function () use ($datos, $usuarioId) {
            $items = $datos['items'];

            // Inyectar creado_por en cada item
            $items = array_map(
                fn ($item) => [...$item, 'creado_por' => $usuarioId],
                $items
            );

            $compra = Compra::create([
                ...$this->atributosCompra($datos),
                'creado_por' => $usuarioId,
            ]);

            $compra->items()->createMany($items);

            $this->sincronizarDocumentos($compra, $datos['documentos'] ?? []);

            return $compra;
        });
    }

    /**
     * Actualiza una compra: reemplaza items y URLs de documentos.
     */
    public function actualizar(
        Compra $compra,
        array $datos,
        int $usuarioId
    ): void {
        $this->validarItems($datos);

        DB::transaction(function () use ($compra, $datos, $usuarioId) {
            $items = $datos['items'];

            $items = array_map(
                fn ($item) => [
                    ...$item,
                    'creado_por'      => $usuarioId,
                    'actualizado_por' => $usuarioId,
                ],
                $items
            );

            $compra->update([
                ...$this->atributosCompra($datos),
                'actualizado_por' => $usuarioId,
            ]);

            // Borrar items anteriores y crear los nuevos
            $compra->items()->delete();
            $compra->items()->createMany($items);

            $this->sincronizarDocumentos($compra, $datos['documentos'] ?? []);
        });
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR
    // =========================================================

    /**
     * Envía la compra a la papelera. Solo si es eliminable.
     */
    public function eliminar(Compra $compra, int $usuarioId): void
    {
        $compra->update(['eliminado_por' => $usuarioId]);
        $compra->delete();
    }

    /**
     * Elimina definitivamente una compra. Los documentos son URLs
     * externas (no archivos en storage local), así que solo se borran
     * los registros.
     */
    public function eliminarDefinitivo(Compra $compra): void
    {
        DB::transaction(function () use ($compra) {
            $compra->items()->delete();
            $compra->documentos()->delete();
            $compra->forceDelete();
        });
    }

    /**
     * Restaura una compra desde la papelera.
     */
    public function restaurar(Compra $compra): void
    {
        $compra->restore();
        $compra->update(['eliminado_por' => null]);
    }

    // =========================================================
    //  HELPERS PRIVADOS
    // =========================================================

    /**
     * Extrae los atributos de la compra (sin items ni documentos).
     * Calcula automáticamente el total = subtotal + igv.
     */
    private function atributosCompra(array $datos): array
    {
        unset($datos['items'], $datos['documentos']);

        $subtotal = (float) ($datos['subtotal'] ?? 0);
        $igv      = (float) ($datos['igv'] ?? 0);

        $datos['total'] = $subtotal + $igv;

        return $datos;
    }

    /**
     * Reemplaza las URLs de documentos de la compra.
     * Ignora URLs vacías y duplicadas.
     */
    private function sincronizarDocumentos(Compra $compra, array $urls): void
    {
        $compra->documentos()->delete();

        $urls = array_values(array_unique(array_filter(array_map('trim', $urls))));

        if ($urls) {
            $compra->documentos()->createMany(
                array_map(fn ($url) => ['url' => $url], $urls)
            );
        }
    }

    /**
     * Valida coherencia entre la compra y sus items.
     *
     * Reglas:
     *  1. Cada item debe tener un precio válido según moneda y tipo de compra.
     *  2. La suma de items no puede exceder el total de la compra.
     */
    private function validarItems(array $datos): void
    {
        $items       = $datos['items'] ?? [];
        $moneda      = $datos['moneda'] ?? 'PEN';
        $tipoCompra  = $datos['tipo_compra'] ?? 'COMPRA';
        $subtotal    = (float) ($datos['subtotal'] ?? 0);
        $igv         = (float) ($datos['igv'] ?? 0);
        $totalCompra = $subtotal + $igv;

        $esAlquiler = $tipoCompra === 'ALQUILER';
        $esUSD      = $moneda === 'USD';

        $sumaItems = 0;

        foreach ($items as $index => $item) {
            $valorItem = match (true) {
                $esAlquiler && $esUSD => (float) ($item['precio_alquiler_dolares'] ?? 0),
                $esAlquiler           => (float) ($item['precio_alquiler_soles'] ?? 0),
                $esUSD                => (float) ($item['precio_compra_dolares'] ?? 0),
                default               => (float) ($item['precio_compra_soles'] ?? 0),
            };

            // Regla 1: cada item debe tener un precio válido
            if ($valorItem <= 0) {
                $campo = match (true) {
                    $esAlquiler && $esUSD => 'precio_alquiler_dolares',
                    $esAlquiler           => 'precio_alquiler_soles',
                    $esUSD                => 'precio_compra_dolares',
                    default               => 'precio_compra_soles',
                };

                throw ValidationException::withMessages([
                    "items.{$index}.{$campo}" => 'El item #' . ($index + 1) . ' debe tener un precio válido según la moneda y tipo de compra.',
                ]);
            }

            $sumaItems += $valorItem;
        }

        // Regla 2: la suma de items no puede exceder el total
        if ($sumaItems > $totalCompra) {
            throw ValidationException::withMessages([
                'items' => sprintf(
                    'La suma de los items (%s) excede el total de la compra (%s).',
                    number_format($sumaItems, 2),
                    number_format($totalCompra, 2)
                ),
            ]);
        }
    }
}