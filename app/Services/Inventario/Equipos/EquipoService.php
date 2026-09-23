<?php

namespace App\Services\Inventario\Equipos;

use App\Enums\TipoSoftware;
use App\Models\Compra;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\Equipo_Software;
use App\Models\Evidencia;
use App\Models\Fabricante;
use App\Models\Modelo;
use App\Models\Sede;
use App\Models\Software;
use App\Models\TipoActivo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EquipoService
{
    public const SIN_REGISTRO_COMPRA = 'SIN_REGISTRO';

    /**
     * Datos comunes para formularios de create/edit.
     */
    public function getFormData(): array
    {
        return [
            'tipoActivos'        => TipoActivo::select('id', 'nombre')->where('estado', true)->orderBy('nombre')->get(),
            'fabricantes'        => Fabricante::with('tipoActivos:id,nombre')->select('id', 'nombre')
                                        ->where('estado', true)->orderBy('nombre')->get(),
            'modelos'            => Modelo::select('id', 'nombre', 'fabricante_id', 'tipo_activo_id')
                                        ->where('estado', true)->orderBy('nombre')->get(),
            'empresas'           => Empresa::select('id', 'razon_social')->where('estado', true)->orderBy('razon_social')->get(),
            'sedes'              => Sede::select('id', 'nombre')->where('estado', true)->orderBy('nombre')->get(),
            'sistemasOperativos' => $this->opcionesSoftware(TipoSoftware::SistemaOperativo),
            'antivirus'          => $this->opcionesSoftware(TipoSoftware::Antivirus),
            'aplicaciones'       => $this->opcionesSoftware(TipoSoftware::Aplicacion),
        ];
    }

    /**
     * Opciones activas del catálogo de software para los selects del formulario.
     */
    protected function opcionesSoftware(TipoSoftware $tipo)
    {
        return Software::select('id', 'nombre', 'nombre_mostrar', 'version')
            ->where('tipo', $tipo)
            ->where('estado', true)
            ->orderBy('nombre')
            ->orderBy('version')
            ->get()
            ->append('nombre_completo');
    }

    /**
     * Reemplaza el software instalado del equipo (equipo_software) con lo enviado en el formulario.
     * Los Form Requests ya validaron que cada id sea del tipo correcto.
     * sync() conserva licencia_id y fecha_instalacion de lo que ya estaba instalado.
     */
    protected function sincronizarSoftware(Equipo $equipo, Request $request): void
    {
        $ids = collect([$request->input('sistema_operativo_id'), $request->input('antivirus_id')])
            ->merge($request->input('aplicaciones', []))
            ->filter()
            ->map(fn ($id) => (int) $id)
            ->unique()
            ->values()
            ->all();

        // Filas en papelera chocarían con el índice único (equipo_id, software_id) al volver a instalar
        Equipo_Software::onlyTrashed()->where('equipo_id', $equipo->id)->forceDelete();

        $equipo->software()->sync($ids);
    }

    /**
     * Construye la query con filtros y búsqueda para el index.
     */
    public function buildIndexQuery(Request $request)
    {
        $query = Equipo::with(
            'creador:id,name',
            'actualizador:id,name',
            'fabricante:id,nombre',
            'tipoActivo:id,nombre',
            'modelo:id,nombre',
            'empresa:id,razon_social',
            'sede:id,nombre',
            'asignacionActual.persona'
        );

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('etiqueta', 'ILIKE', "%{$search}%")
                    ->orWhere('numero_serie', 'ILIKE', "%{$search}%")
                    ->orWhereHas('fabricante', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('tipoActivo', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('modelo', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('empresa', fn ($q) => $q->where('razon_social', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('sede', fn ($q) => $q->where('nombre', 'ILIKE', "%{$search}%"))
                    ->orWhereHas('asignacionActual.persona', function ($q) use ($search) {
                        $q->where('nombres', 'ILIKE', "%{$search}%")
                            ->orWhere('apellidos', 'ILIKE', "%{$search}%")
                            ->orWhere('numero_documento', 'ILIKE', "%{$search}%");
                    });
            });
        }

        $filterMap = [
            'fabricante_id' => 'fabricante_id',
            'tipo_activo_id' => 'tipo_activo_id',
            'modelo_id'     => 'modelo_id',
            'empresa_id'    => 'empresa_id',
            'sede_id'       => 'sede_id',
            'estado'        => 'estado',
        ];

        $todosLosEstados = [
            'DISPONIBLE', 'ASIGNADO', 'RESERVADO', 
            'INOPERATIVO', 'EN_MANTENIMIENTO', 'EN_REPARACION', 'INACTIVO'
        ];

        $filters = [];
        foreach ($filterMap as $param => $column) {
            $value = $request->input($param);

            if ($value === null || $value === '' || $value === []) {
                continue;
            }

            // Normalizar si viene como string separado por comas
            if (is_string($value) && str_contains($value, ',')) {
                $value = explode(',', $value);
            }

            // Forzar array si es el campo estado para soportar selección múltiple
            if (!is_array($value) && $column === 'estado') {
                $value = [$value];
            }

            if (is_array($value)) {
                $cleanValues = array_filter($value, fn ($v) => $v !== null && $v !== '' && $v !== '__toggle_all__');

                // Si seleccionó todos los estados o el array quedó vacío, omitimos el filtro
                if ($column === 'estado' && (count($cleanValues) >= count($todosLosEstados) || empty($cleanValues))) {
                    $filters[$param] = [];
                    continue; 
                }

                if (!empty($cleanValues)) {
                    $query->whereIn($column, $cleanValues);
                }
                $filters[$param] = $cleanValues;
            } else {
                $query->where($column, $value);
                $filters[$param] = $value;
            }
        }

        $this->filtrarPorModalidad($query, $request, $filters);

        return [$query, $filters];
    }

    /**
     * La modalidad no se guarda en equipos: sale de la compra a la que está vinculado
     * (compra_items → compras.tipo_compra). SIN_REGISTRO = equipos sin compra ni alquiler.
     */
    protected function filtrarPorModalidad($query, Request $request, array &$filters): void
    {
        $valor = $request->input('modalidad_adquisicion');
        $modalidades = is_array($valor) ? $valor : explode(',', (string) $valor);
        $modalidades = array_values(array_intersect($modalidades, [...Compra::TIPOS, self::SIN_REGISTRO_COMPRA]));

        if (empty($modalidades)) {
            return;
        }

        $tipos = array_values(array_intersect($modalidades, Compra::TIPOS));

        $query->where(function ($q) use ($tipos, $modalidades) {
            if ($tipos) {
                $q->orWhereHas('item_compra.compra', fn ($c) => $c->whereIn('tipo_compra', $tipos));
            }
            if (in_array(self::SIN_REGISTRO_COMPRA, $modalidades, true)) {
                $q->orWhereDoesntHave('item_compra.compra');
            }
        });

        $filters['modalidad_adquisicion'] = $modalidades;
    }
    /**
     * Datos auxiliares para el index (filtros dependientes).
     */
    public function getIndexAuxData(Request $request): array
    {
        $tipoActivos = TipoActivo::select('id', 'nombre')->orderBy('nombre')->get();
        $empresas    = Empresa::select('id', 'razon_social')->orderBy('razon_social')->get();
        $sedes       = Sede::select('id', 'nombre')->orderBy('nombre')->get();

        $fabricantesQuery = Fabricante::select('id', 'nombre')->orderBy('nombre');
        if ($request->filled('tipo_activo_id')) {
            $fabricantesQuery->whereHas('modelos', function ($q) use ($request) {
                $q->where('tipo_activo_id', $request->tipo_activo_id);
            });
        }
        $fabricantes = $fabricantesQuery->get();

        $modelosQuery = Modelo::select('id', 'nombre', 'fabricante_id', 'tipo_activo_id')->orderBy('nombre');
        if ($request->filled('tipo_activo_id')) {
            $modelosQuery->where('tipo_activo_id', $request->tipo_activo_id);
        }
        if ($request->filled('fabricante_id')) {
            $modelosQuery->where('fabricante_id', $request->fabricante_id);
        }
        $modelos = $modelosQuery->get();

        return [
            'fabricantes' => $fabricantes,
            'tipoActivos' => $tipoActivos,
            'modelos'     => $modelos,
            'empresas'    => $empresas,
            'sedes'       => $sedes,
        ];
    }

    /**
     * Crea un equipo y sus evidencias.
     */
    public function store(Request $request): Equipo
    {
        return DB::transaction(function () use ($request) {
            $equipo = Equipo::create([
                'etiqueta'              => $request->etiqueta,
                'estado'                => $request->estado ?? 'DISPONIBLE',
                'tipo_activo_id'        => $request->tipo_activo_id,
                'fabricante_id'         => $request->fabricante_id,
                'modelo_id'             => $request->modelo_id,
                'empresa_id'            => $request->empresa_id,
                'sede_id'               => $request->sede_id,
                'numero_serie'          => $request->numero_serie,
                'color'                 => $request->color,
                'ip'                    => $request->ip,
                'mac_wifi'              => $request->mac_wifi,
                'mac_ethernet'          => $request->mac_ethernet,
                'nombre_pc'             => $request->nombre_pc,
                'nombre_usuario_pc'     => $request->nombre_usuario_pc,
                'dominio'               => $request->dominio,
                'os_licenciado'         => $request->boolean('os_licenciado'),
                'vpn'                   => $request->vpn,
                'tipo_acceso_remoto'    => $request->tipo_acceso_remoto,
                'codigo_acceso_remoto'  => $request->codigo_acceso_remoto,
                'ultimo_mantenimiento'  => $request->ultimo_mantenimiento,
                'notas_condicion'       => $request->notas_condicion,
                'creado_por'            => auth()->id(),
                'actualizado_por'       => auth()->id(),
            ]);

            $this->sincronizarSoftware($equipo, $request);
            $this->storeEvidencias($equipo, $request);

            return $equipo;
        });
    }

    /**
     * Guarda las evidencias del equipo (solo creación).
     */
    protected function storeEvidencias(Equipo $equipo, Request $request): void
    {
        if (! $request->hasFile('evidencias')) {
            return;
        }

        foreach ($request->file('evidencias') as $index => $file) {
            $categoria   = $request->input("evidencias.$index.categoria", 'OTRO');
            $tipo_evento = 'REGISTRO_INICIAL';
            $notas       = $request->input("evidencias.$index.notas", null);

            $year     = date('Y');
            $filename = $equipo->etiqueta . '_' . $tipo_evento . '_' . Str::uuid() . '.' . $file->getClientOriginalExtension();
            $path     = "evidencias/equipos/{$year}/{$equipo->etiqueta}/{$tipo_evento}/{$filename}";

            Storage::disk('uploads')->put($path, file_get_contents($file));

            Evidencia::create([
                'equipo_id'          => $equipo->id,
                'asignacion_id'      => null,
                'solicitud_infra_id' => null,
                'tipo_evento'        => $tipo_evento,
                'categoria'          => $categoria,
                'disco'              => 'uploads',
                'ruta_archivo'       => $path,
                'nombre_original'    => $file->getClientOriginalName(),
                'mime_type'          => $file->getMimeType(),
                'tamano_bytes'       => $file->getSize(),
                'hash_sha256'        => hash_file('sha256', $file->getRealPath()),
                'notas'              => $notas,
                'creado_por'         => auth()->id(),
                'actualizado_por'    => auth()->id(),
            ]);
        }
    }

    /**
     * Actualiza un equipo, sus evidencias (elimina/actualiza notas).
     */
    public function update(int $id, Request $request): Equipo
    {
        return DB::transaction(function () use ($id, $request) {
            $equipo = Equipo::findOrFail($id);

            $equipo->update([
                'etiqueta'              => $request->etiqueta,
                'estado'                => $request->estado,
                'tipo_activo_id'        => $request->tipo_activo_id,
                'fabricante_id'         => $request->fabricante_id,
                'modelo_id'             => $request->modelo_id,
                'empresa_id'            => $request->empresa_id,
                'sede_id'               => $request->sede_id,
                'numero_serie'          => $request->numero_serie,
                'color'                 => $request->color,
                'ip'                    => $request->ip,
                'mac_wifi'              => $request->mac_wifi,
                'mac_ethernet'          => $request->mac_ethernet,
                'nombre_pc'             => $request->nombre_pc,
                'nombre_usuario_pc'     => $request->nombre_usuario_pc,
                'dominio'               => $request->dominio,
                'os_licenciado'         => $request->boolean('os_licenciado'),
                'vpn'                   => $request->vpn,
                'tipo_acceso_remoto'    => $request->tipo_acceso_remoto,
                'codigo_acceso_remoto'  => $request->codigo_acceso_remoto,
                'ultimo_mantenimiento'  => $request->ultimo_mantenimiento,
                'notas_condicion'       => $request->notas_condicion,
                'actualizado_por'       => auth()->id(),
            ]);

            $this->sincronizarSoftware($equipo, $request);
            $this->deleteEvidencias($request);
            $this->updateEvidenciasNotas($request);

            return $equipo;
        });
    }

    /**
     * Elimina evidencias marcadas para eliminar.
     */
    protected function deleteEvidencias(Request $request): void
    {
        $eliminar = $request->input('evidencias_eliminar');
        if (is_string($eliminar)) {
            $eliminar = json_decode($eliminar, true);
        }

        if (! is_array($eliminar)) {
            return;
        }

        foreach ($eliminar as $evidenciaId) {
            $evidencia = Evidencia::find($evidenciaId);
            if ($evidencia) {
                if ($evidencia->ruta_archivo && Storage::disk('uploads')->exists($evidencia->ruta_archivo)) {
                    Storage::disk('uploads')->delete($evidencia->ruta_archivo);
                }
                $evidencia->delete();
            }
        }
    }

    /**
     * Actualiza notas de evidencias existentes.
     */
    protected function updateEvidenciasNotas(Request $request): void
    {
        $notas = $request->input('evidencias_notas');
        if (is_string($notas)) {
            $notas = json_decode($notas, true);
        }

        if (! is_array($notas)) {
            return;
        }

        foreach ($notas as $evidenciaId => $nota) {
            Evidencia::where('id', $evidenciaId)->update(['notas' => $nota]);
        }
    }

    /**
     * Cambia el estado de un equipo y registra historial.
     */
    public function toggleStatus(Equipo $equipo, array $validated, int $userId): void
    {
        DB::transaction(function () use ($equipo, $validated, $userId) {
            $estadoAnterior = $equipo->estado;

            $equipo->update([
                'estado'          => $validated['estado'],
                'actualizado_por' => $userId,
            ]);

            $equipo->estadoHistorial()->create([
                'estado_anterior' => $estadoAnterior,
                'estado_nuevo'    => $validated['estado'],
                'motivo'          => $validated['motivo'] ?? null,
                'usuario_id'      => $userId,
                'fecha_cambio'    => now(),
            ]);
        });
    }

    /**
     * Genera la última etiqueta disponible.
     */
    public function ultimaEtiqueta(?int $empresaId, ?int $tipoActivoId): array
    {
        if (! $tipoActivoId) {
            return ['etiqueta' => '', 'ultima' => ''];
        }

        $tipo = TipoActivo::find($tipoActivoId);
        if (! $tipo) {
            return ['etiqueta' => '', 'ultima' => ''];
        }

        $ultimaEmpresa          = '';
        $etiquetaGeneradaEmpresa = '';

        if ($empresaId) {
            $empresa = Empresa::find($empresaId);
            if ($empresa) {
                $prefijoEmpresa = $empresa->abreviatura . $tipo->abreviatura;
                $ultima = Equipo::where('etiqueta', 'like', $prefijoEmpresa . '%')
                    ->orderBy('id', 'desc')
                    ->first();

                if ($ultima) {
                    $ultimaEmpresa = $ultima->etiqueta;
                    $numero        = (int) substr($ultima->etiqueta, strlen($prefijoEmpresa));
                    $siguiente     = $numero + 1;
                } else {
                    $siguiente = 1;
                }

                $etiquetaGeneradaEmpresa = $prefijoEmpresa . str_pad($siguiente, 4, '0', STR_PAD_LEFT);
            }
        }

        if ($empresaId) {
            return [
                'etiqueta' => $etiquetaGeneradaEmpresa,
                'ultima'   => $ultimaEmpresa,
            ];
        }

        return [
            'etiqueta'       => '',
            'ultima'         => '',
            'ultima_empresa' => $ultimaEmpresa,
        ];
    }
}