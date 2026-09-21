<?php

namespace App\Services\Compras;

use App\Models\Compra;
use App\Models\CompraItem;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\TipoCambio;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class CompraService
{
    // =========================================================
    //  LECTURA — datos para formularios
    // =========================================================

    /**
     * Todo lo que necesita el formulario de Create/Edit.
     */
    public function datosParaFormulario(): array
    {
        return [
            'tiposCambio'        => $this->tiposCambio(),
            'equiposDisponibles' => $this->equiposDisponibles(),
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
        // IDs de equipos que ya están en compras activas (excepto la que estamos editando)
        $equiposOcupados = CompraItem::query()
            ->whereHas('compra', function ($q) use ($compra) {
                $q->whereIn('estado_compra', Compra::ESTADOS_ACTIVOS);

                if ($compra) {
                    $q->where('id', '!=', $compra->id);
                }
            })
            ->pluck('equipo_id')
            ->unique();

        return Equipo::query()
            ->with(['modelo:id,nombre,fabricante_id', 'modelo.fabricante:id,nombre'])
            ->select('id', 'etiqueta', 'numero_serie', 'modelo_id', 'empresa_id')
            ->whereNotIn('id', $equiposOcupados)
            ->orderBy('etiqueta')
            ->get()
            ->map(fn ($e) => [
                'id'         => $e->id,
                'label'      => $e->etiqueta,
                'sublabel'   => trim(implode(' · ', array_filter([
                    $e->modelo?->fabricante?->nombre,
                    $e->modelo?->nombre,
                ]))),
                'serie'      => $e->numero_serie,
                'empresa_id' => $e->empresa_id,
                'modelo_id'  => $e->modelo_id,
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
     * Crea una compra con sus items y documento.
     */
    public function crear(array $datos, ?UploadedFile $documento, int $usuarioId): Compra
    {
        $this->validarItems($datos);

        return DB::transaction(function () use ($datos, $documento, $usuarioId) {
            $items = $datos['items'];

            // ✅ Inyectar creado_por en cada item
            $items = array_map(
                fn ($item) => [...$item, 'creado_por' => $usuarioId],
                $items
            );

            $compra = Compra::create([
                ...$this->atributosCompra($datos),
                'documento_path'            => $documento?->store('compras/documentos', 'uploads'),
                'documento_nombre_original' => $documento?->getClientOriginalName(),
                'creado_por'                => $usuarioId,
            ]);

            $compra->items()->createMany($items);

            return $compra;
        });
    }

    /**
     * Actualiza una compra: reemplaza items y opcionalmente el documento.
     */
    public function actualizar(
        Compra $compra,
        array $datos,
        ?UploadedFile $documento,
        int $usuarioId
    ): void {
        $this->validarItems($datos);

        DB::transaction(function () use ($compra, $datos, $documento, $usuarioId) {
            $items = $datos['items'];

            // ✅ Inyectar creado_por / actualizado_por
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
                'documento_path'            => $documento?->store('compras/documentos', 'uploads')
                                                ?? $compra->documento_path,
                'documento_nombre_original' => $documento?->getClientOriginalName()
                                                ?? $compra->documento_nombre_original,
                'actualizado_por'           => $usuarioId,
            ]);

            // Borrar items anteriores y crear los nuevos
            $compra->items()->delete();
            $compra->items()->createMany($items);
        });
        // \Log::info('Items que llegan del request', [
        //     'items' => $datos['items'] ?? [],
        // ]);
    }

    // =========================================================
    //  ELIMINAR / RESTAURAR
    // =========================================================

    /**
     * Envía la compra a la papelera. Solo si es eliminable.
     */
    public function eliminar(Compra $compra, int $usuarioId): void
    {
        if (! $compra->esEliminable()) {
            abort(403, 'Solo se pueden eliminar compras canceladas.');
        }

        $compra->update(['eliminado_por' => $usuarioId]);
        $compra->delete();
    }

    /**
     * Elimina definitivamente una compra y sus archivos.
     */
    public function eliminarDefinitivo(Compra $compra): void
    {
        if ($compra->documento_path) {
            Storage::disk('uploads')->delete($compra->documento_path);
        }

        $compra->items()->each(function ($item) {
            if ($item->foto_path) {
                Storage::disk('uploads')->delete($item->foto_path);
            }
            $item->delete();
        });

        $compra->forceDelete();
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
     * Extrae los atributos de la compra (sin items ni documento).
     * Calcula automáticamente el total = subtotal + igv.
     */
    private function atributosCompra(array $datos): array
    {
        unset($datos['items'], $datos['documento']);

        $subtotal = (float) ($datos['subtotal'] ?? 0);
        $igv      = (float) ($datos['igv'] ?? 0);

        $datos['total'] = $subtotal + $igv;

        return $datos;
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
        $items      = $datos['items'] ?? [];
        $moneda     = $datos['moneda'] ?? 'PEN';
        $tipoCompra = $datos['tipo_compra'] ?? 'DIRECTA';
        $subtotal   = (float) ($datos['subtotal'] ?? 0);
        $igv        = (float) ($datos['igv'] ?? 0);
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