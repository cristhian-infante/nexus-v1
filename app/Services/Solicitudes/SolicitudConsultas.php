<?php

namespace App\Services\Solicitudes;

use App\Enums\EstadoSolicitud;
use App\Models\Area;
use App\Models\Asignacion;
use App\Models\Empresa;
use App\Models\ModuloSiga;
use App\Models\Persona;
use App\Models\Sede;
use App\Models\Solicitud;
use App\Models\SolicitudCorreo;
use App\Models\SolicitudEquipo;
use App\Models\SolicitudHistorial;
use App\Models\SolicitudIa;
use App\Models\SolicitudSap;
use App\Models\SolicitudSiga;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;

/**
 * Lo que necesitan las pantallas de solicitudes (listas, detalle y formulario), ya filtrado por lo
 * que el usuario puede ver. La lógica del recorrido vive en SolicitudService.
 */
class SolicitudConsultas
{
    private const POR_PAGINA = 15;

    private const VISTAS = ['mias', 'por_aprobar', 'ti', 'todas'];

    /**
     * @return array<string, mixed>
     */
    public function listar(Request $request, User $user): array
    {
        $esTi = $user->can('soporte.solicitudes.ver-todas');
        $vista = in_array($request->input('vista'), self::VISTAS, true) ? $request->input('vista') : null;
        // Por defecto: TI ve su cola; quien tiene algo que aprobar, eso; el resto, las suyas
        $vista ??= $esTi ? 'ti' : (Solicitud::porAprobarDe($user)->exists() ? 'por_aprobar' : 'mias');
        if (in_array($vista, ['ti', 'todas'], true) && ! $esTi) {
            $vista = 'mias';
        }

        $query = Solicitud::query()
            ->visiblesPara($user)
            ->with(['solicitante:id,name', 'area:id,nombre', 'jefe:id,name', 'gerente:id,name', 'tecnico:id,name', 'correo', 'siga.accesos', 'sap', 'ia', 'equipo']);

        match ($vista) {
            'mias' => $query->where('solicitante_id', $user->id),
            'por_aprobar' => $query->porAprobarDe($user),
            'ti' => $query->whereIn('estado', [EstadoSolicitud::Aprobada, EstadoSolicitud::EnAtencion]),
            default => null,
        };

        $search = trim((string) $request->input('search', ''));
        if ($search !== '') {
            $numero = preg_match('/^(?:rq-?)?0*(\d+)$/i', $search, $m) ? (int) $m[1] : null;
            $query->where(fn (Builder $q) => $q
                ->whereLike('persona_nombre', "%{$search}%")
                ->orWhereHas('solicitante', fn (Builder $s) => $s->whereLike('name', "%{$search}%"))
                ->when($numero, fn (Builder $n) => $n->orWhere('numero', $numero)));
        }

        $estados = array_values(array_intersect((array) $request->input('estado', []), array_column(EstadoSolicitud::cases(), 'value')));
        if ($estados !== []) {
            $query->whereIn('estado', $estados);
        }

        return [
            'solicitudes' => $query->orderByDesc('created_at')
                ->paginate(self::POR_PAGINA)
                ->withQueryString()
                ->through(fn (Solicitud $s) => $this->fila($s)),
            'vista' => $vista,
            'search' => $search,
            'filters' => ['estado' => $estados],
            'esTi' => $esTi,
            'resumen' => [
                'por_aprobar' => Solicitud::porAprobarDe($user)->count(),
                'mias_activas' => Solicitud::where('solicitante_id', $user->id)->whereNotIn('estado', [EstadoSolicitud::Completada, EstadoSolicitud::Rechazada, EstadoSolicitud::Cancelada])->count(),
                'ti_sin_tomar' => $esTi ? Solicitud::where('estado', EstadoSolicitud::Aprobada)->count() : null,
                'ti_en_atencion' => $esTi ? Solicitud::where('estado', EstadoSolicitud::EnAtencion)->count() : null,
            ],
            'estados' => EstadoSolicitud::opciones(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function detalle(Solicitud $solicitud, User $user): array
    {
        $solicitud->load([
            'solicitante:id,name,email,persona_id', 'empresa:id,razon_social', 'area:id,nombre', 'sede:id,nombre',
            'jefe:id,name', 'gerente:id,name', 'tecnico:id,name', 'rechazadaPor:id,name',
            'correo', 'siga.empresas:id,razon_social,abreviatura', 'siga.accesos.modulo:id,nombre',
            'sap.empresas:id,razon_social,abreviatura', 'ia', 'equipo',
            'historial.usuario:id,name', 'asignaciones.equipo:id,etiqueta', 'asignaciones.actaEntrega:id,asignacion_id,tipo_documento',
        ]);

        $puedeAtender = $user->can('atender', $solicitud);

        return [
            'solicitud' => [
                ...$this->fila($solicitud),
                'para_quien' => $solicitud->para_quien,
                'para_quien_etiqueta' => Solicitud::PARA_QUIEN[$solicitud->para_quien] ?? $solicitud->para_quien,
                'fecha_ingreso' => $solicitud->fecha_ingreso?->format('Y-m-d'),
                'documento' => $solicitud->documento,
                'cargo' => $solicitud->cargo,
                'empresa' => $solicitud->empresa?->razon_social,
                'sede' => $solicitud->sede?->nombre,
                'supervisor' => $solicitud->supervisor,
                'contacto' => $solicitud->contacto,
                'canal' => Solicitud::CANALES[$solicitud->canal_notificacion] ?? $solicitud->canal_notificacion,
                'solicitante_correo' => $solicitud->solicitante?->email,
                'aprobada_jefe_at' => $solicitud->aprobada_jefe_at?->toIso8601String(),
                'aprobada_gerente_at' => $solicitud->aprobada_gerente_at?->toIso8601String(),
                'autoaprobada' => $solicitud->autoaprobada,
                'rechazada_por' => $solicitud->rechazadaPor?->name,
                'motivo_rechazo' => $solicitud->motivo_rechazo,
                'en_atencion_at' => $solicitud->en_atencion_at?->toIso8601String(),
                'completada_at' => $solicitud->completada_at?->toIso8601String(),
                'notas_atencion' => $solicitud->notas_atencion,
                'bloques' => $this->bloques($solicitud),
                'pide_equipos' => (bool) $solicitud->equipo?->pideEquiposFisicos(),
                'asignaciones' => $solicitud->asignaciones->map(fn (Asignacion $a) => [
                    'id' => $a->id,
                    'equipo' => $a->equipo?->etiqueta,
                    'fecha' => $a->fecha_asignacion?->format('Y-m-d'),
                    'acta_id' => $a->actaEntrega?->id,
                ])->values(),
            ],
            'historial' => $solicitud->historial->map(fn (SolicitudHistorial $h) => [
                'id' => $h->id,
                'accion' => $h->accion,
                'detalle' => $h->detalle,
                'usuario' => $h->usuario?->name ?? 'Sistema',
                'created_at' => $h->created_at?->toIso8601String(),
            ]),
            'puede' => [
                'aprobar' => $user->can('aprobar', $solicitud),
                'cancelar' => $user->can('cancelar', $solicitud),
                'atender' => $puedeAtender,
                'completar' => $user->can('completar', $solicitud),
            ],
            'tecnicos' => $puedeAtender
                ? User::permission('soporte.solicitudes.atender')->where('estado', true)->orderBy('name')->get(['id', 'name'])
                : [],
            'asignacionesDisponibles' => $puedeAtender ? $this->asignacionesDisponibles($solicitud) : [],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function formulario(User $user): array
    {
        $persona = $user->persona?->loadMissing('cargo:id,nombre');
        $areaDelAd = Area::porNombreAproximado($user->area_ad);

        return [
            'areas' => Area::query()
                ->where('estado', true)
                ->with(['jefe:id,name', 'gerente:id,name'])
                ->orderBy('nombre')
                ->get()
                ->map(fn (Area $a) => ['id' => $a->id, 'nombre' => $a->nombre, 'jefe' => $a->jefe?->name, 'gerente' => $a->gerente?->name]),
            'areaSugerida' => $areaDelAd?->id,
            'empresas' => Empresa::orderBy('razon_social')->get(['id', 'razon_social', 'abreviatura', 'aplica_siga', 'aplica_sap']),
            'sedes' => Sede::orderBy('nombre')->get(['id', 'nombre']),
            'modulosSiga' => ModuloSiga::where('estado', true)->orderBy('nombre')->get(['id', 'nombre']),
            'yo' => [
                'nombre' => $user->name,
                'documento' => $persona?->numero_documento,
                'cargo' => $persona?->cargo?->nombre,
                'empresa_id' => $persona?->empresa_id,
                'sede_id' => $persona?->sede_id,
                'area_ad' => $user->area_ad,
                'jefe' => $user->jefe_ad_nombre,
            ],
            'opciones' => [
                'paraQuien' => $this->opciones(Solicitud::PARA_QUIEN),
                'canales' => $this->opciones(Solicitud::CANALES),
                'tiposCorreo' => $this->opciones(SolicitudCorreo::TIPOS),
                'licencias' => $this->opciones(SolicitudCorreo::LICENCIAS),
                'permisosSiga' => $this->opciones(SolicitudSiga::PERMISOS),
                'modosSap' => $this->opciones(SolicitudSap::MODOS),
                'herramientasIa' => $this->opciones(SolicitudIa::HERRAMIENTAS),
                'equipos' => $this->opciones(SolicitudEquipo::EQUIPOS),
                'telefonia' => $this->opciones(SolicitudEquipo::TELEFONIA),
            ],
        ];
    }

    // =========================================================

    /**
     * @return array<string, mixed>
     */
    private function fila(Solicitud $s): array
    {
        $aprobador = match ($s->estado) {
            EstadoSolicitud::PendJefe => $s->jefe?->name,
            EstadoSolicitud::PendGerencia => $s->gerente?->name,
            default => null,
        };

        return [
            'id' => $s->id,
            'codigo' => $s->codigo,
            'persona_nombre' => $s->persona_nombre,
            'solicitante' => $s->solicitante?->name,
            'area' => $s->area?->nombre,
            'estado' => $s->estado->value,
            'estado_etiqueta' => $s->estado->etiqueta(),
            'resumen' => $s->resumen(),
            'aprobador_actual' => $aprobador,
            'jefe' => $s->jefe?->name,
            'gerente' => $s->gerente?->name,
            'tecnico' => $s->tecnico?->name,
            'created_at' => $s->created_at?->toIso8601String(),
        ];
    }

    /**
     * Lo pedido, bloque por bloque, en texto listo para mostrar.
     *
     * @return array<string, mixed>
     */
    private function bloques(Solicitud $s): array
    {
        return array_filter([
            'correo' => $s->correo ? [
                'tipo' => SolicitudCorreo::TIPOS[$s->correo->tipo] ?? $s->correo->tipo,
                'licencias' => collect($s->correo->licencias ?? [])->map(fn ($l) => SolicitudCorreo::LICENCIAS[$l] ?? $l)->values(),
                'detalle' => $s->correo->detalle,
            ] : null,
            'siga' => $s->siga ? [
                'empresas' => $s->siga->empresas->map(fn (Empresa $e) => $e->abreviatura ?: $e->razon_social)->values(),
                'accesos' => $s->siga->accesos->map(fn ($a) => ['modulo' => $a->modulo?->nombre, 'permiso' => SolicitudSiga::PERMISOS[$a->permiso] ?? $a->permiso])->values(),
                'detalle' => $s->siga->detalle,
            ] : null,
            'sap' => $s->sap ? [
                'empresas' => $s->sap->empresas->map(fn (Empresa $e) => $e->abreviatura ?: $e->razon_social)->values(),
                'modo' => SolicitudSap::MODOS[$s->sap->modo] ?? $s->sap->modo,
                'detalle' => $s->sap->detalle,
            ] : null,
            'ia' => $s->ia ? ['herramientas' => $s->ia->elegidas(), 'detalle' => $s->ia->detalle] : null,
            'equipo' => $s->equipo ? ['items' => $s->equipo->elegidos(), 'detalle' => $s->equipo->detalle] : null,
        ]);
    }

    /**
     * Asignaciones vigentes de la persona beneficiaria que aún no están vinculadas a una solicitud.
     *
     * @return list<array{id: int, equipo: string|null, fecha: string|null}>
     */
    private function asignacionesDisponibles(Solicitud $s): array
    {
        $personaId = $s->para_quien === 'para_mi'
            ? $s->solicitante?->persona_id
            : ($s->documento ? Persona::where('numero_documento', $s->documento)->value('id') : null);

        if (! $personaId) {
            return [];
        }

        return Asignacion::query()
            ->vigentes()
            ->porPersona($personaId)
            ->whereNull('solicitud_id')
            ->with('equipo:id,etiqueta')
            ->get()
            ->map(fn (Asignacion $a) => ['id' => $a->id, 'equipo' => $a->equipo?->etiqueta, 'fecha' => $a->fecha_asignacion?->format('Y-m-d')])
            ->all();
    }

    /**
     * @param  array<string, string>  $mapa
     * @return list<array{value: string, label: string}>
     */
    private function opciones(array $mapa): array
    {
        return collect($mapa)->map(fn ($label, $value) => ['value' => $value, 'label' => $label])->values()->all();
    }
}
