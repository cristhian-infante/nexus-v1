<?php

namespace App\Services;

use App\Models\Asignacion;
use App\Models\Equipo;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function __construct(private PanelResumen $panel) {}

    /**
     * Roles que ven el inventario global.
     */
    private const ROLES_INVENTARIO_GLOBAL = [
        'Super Administrador',
        'Administrador',
        'Gerente TI',
        'Jefe TI',
        'Coordinador Infraestructura',
        'Analista Infraestructura',
        'Asistente Infraestructura',
    ];

    /**
     * Estados válidos del inventario.
     * Si cambian, solo se editan aquí.
     */
    private const ESTADOS = [
        'DISPONIBLE',
        'ASIGNADO',
        'RESERVADO',
        'EN_MANTENIMIENTO',
        'EN_REPARACION',
        'INOPERATIVO',
        'INACTIVO',
    ];

    /**
     * Devuelve todo lo que el dashboard necesita para un usuario.
     */
    public function datosParaUsuario(User $user): array
    {
        $puedeVerGlobal = $user->hasAnyRole(self::ROLES_INVENTARIO_GLOBAL);
        $asignaciones = $this->asignacionesDe($user);

        return [
            'asignaciones' => $asignaciones,
            'estadisticas' => $puedeVerGlobal
                ? $this->estadisticasGlobales($asignaciones)
                : $this->estadisticasPersonales($asignaciones),
            'usuario' => $this->datosUsuario($user),
            'permisos' => [
                'ver_inventario_global' => $puedeVerGlobal,
            ],
            'panel' => $this->panel->para($user),
        ];
    }

    /**
     * Asignaciones activas (no devueltas) del usuario.
     */
    private function asignacionesDe(User $user)
    {
        return Asignacion::with([
            'equipo.tipoActivo',
            'equipo.fabricante',
            'equipo.modelo',
            'equipo.software',
            'equipo.empresa',
            'equipo.sede',
            'persona',
            'creador',
            'actualizador',
        ])
            ->where('persona_id', $user->persona_id)
            ->whereNull('fecha_devolucion')
            ->orderByDesc('fecha_asignacion')
            ->get()
            ->each(fn (Asignacion $a) => $a->equipo?->append(Equipo::SOFTWARE_APPENDS));
    }

    /**
     * Datos del usuario para el hero del dashboard.
     */
    private function datosUsuario(User $user): ?array
    {
        if (! $user->persona) {
            return null;
        }

        return [
            'id' => $user->persona->id,
            'nombres' => $user->persona->nombres,
            'apellidos' => $user->persona->apellidos,
            'nombre_completo' => $user->persona->nombre_completo,
            'correo' => $user->persona->correo,
            'cargo' => $user->persona->cargo?->nombre ?? 'Sin cargo',
        ];
    }

    // =========================================================
    //  ESTADÍSTICAS GLOBALES
    // =========================================================

    private function estadisticasGlobales($asignaciones): array
    {
        $conteoPorEstado = $this->conteoPorEstado();
        $conteoPorTipoYEstado = $this->conteoPorTipoYEstado();
        $totalGlobal = array_sum($conteoPorEstado);
        $totalPersonal = $asignaciones->count();

        return [
            // Totales generales
            'total_equipos' => $totalPersonal,
            'total_equipos_global' => $totalGlobal,
            'equipos_activos' => $this->sumar($conteoPorEstado, ['DISPONIBLE', 'ASIGNADO', 'RESERVADO']),
            'equipos_asignados' => $conteoPorEstado['ASIGNADO'] ?? 0,

            // Totales por estado
            'equipos_disponibles' => $conteoPorEstado['DISPONIBLE'] ?? 0,
            'equipos_reservados' => $conteoPorEstado['RESERVADO'] ?? 0,
            'equipos_mantenimiento' => $conteoPorEstado['EN_MANTENIMIENTO'] ?? 0,
            'equipos_reparacion' => $conteoPorEstado['EN_REPARACION'] ?? 0,
            'equipos_inoperativos' => $conteoPorEstado['INOPERATIVO'] ?? 0,
            'equipos_inactivos' => $conteoPorEstado['INACTIVO'] ?? 0,

            // Distribución personal (para el filtro)
            'tipos_equipos' => $this->contarTiposDeAsignaciones($asignaciones),

            // Distribución global
            ...$this->distribucionPorTipo($conteoPorTipoYEstado),
        ];
    }

    private function estadisticasPersonales($asignaciones): array
    {
        $total = $asignaciones->count();
        $tipos = $this->contarTiposDeAsignaciones($asignaciones);

        // Base: todo en cero excepto lo personal
        $vacios = [
            'equipos_disponibles' => 0,
            'equipos_reservados' => 0,
            'equipos_mantenimiento' => 0,
            'equipos_reparacion' => 0,
            'equipos_inoperativos' => 0,
            'equipos_inactivos' => 0,
        ];

        // Los 7 mapas por tipo van vacíos
        $mapasVacios = [
            'equipos_disponibles_por_tipo' => [],
            'equipos_asignados_por_tipo' => [],
            'equipos_reservados_por_tipo' => [],
            'equipos_mantenimiento_por_tipo' => [],
            'equipos_reparacion_por_tipo' => [],
            'equipos_inoperativos_por_tipo' => [],
            'equipos_inactivos_por_tipo' => [],
        ];

        return [
            'total_equipos' => $total,
            'total_equipos_global' => $total,
            'equipos_activos' => $total,
            'equipos_asignados' => $total,
            ...$vacios,
            'tipos_equipos' => $tipos,
            ...$mapasVacios,
        ];
    }

    // =========================================================
    //  HELPERS (queries reutilizables)
    // =========================================================

    /**
     * Conteo total por estado (1 query).
     */
    private function conteoPorEstado(): array
    {
        return Equipo::query()
            ->select('estado', DB::raw('COUNT(*) as total'))
            ->groupBy('estado')
            ->pluck('total', 'estado')
            ->toArray();
    }

    /**
     * Conteo por tipo × estado (1 query).
     * Devuelve: [tipo => [estado => total]]
     */
    private function conteoPorTipoYEstado()
    {
        return Equipo::query()
            ->join('tipo_activos', 'equipos.tipo_activo_id', '=', 'tipo_activos.id')
            ->select('tipo_activos.nombre as tipo', 'equipos.estado', DB::raw('COUNT(*) as total'))
            ->groupBy('tipo_activos.nombre', 'equipos.estado')
            ->get()
            ->groupBy('tipo');
    }

    /**
     * Transforma la data agrupada en los 7 mapas que espera el frontend.
     * Evita repetir la misma estructura 7 veces.
     */
    private function distribucionPorTipo($conteoPorTipoYEstado): array
    {
        return [
            'equipos_disponibles_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'DISPONIBLE'),
            'equipos_asignados_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'ASIGNADO'),
            'equipos_reservados_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'RESERVADO'),
            'equipos_mantenimiento_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'EN_MANTENIMIENTO'),
            'equipos_reparacion_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'EN_REPARACION'),
            'equipos_inoperativos_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'INOPERATIVO'),
            'equipos_inactivos_por_tipo' => $this->extraerEstado($conteoPorTipoYEstado, 'INACTIVO'),
        ];
    }

    /**
     * Extrae el conteo de un estado específico desde la data agrupada.
     */
    private function extraerEstado($conteoPorTipoYEstado, string $estado): array
    {
        $resultado = [];
        foreach ($conteoPorTipoYEstado as $tipo => $filas) {
            $fila = $filas->firstWhere('estado', $estado);
            $resultado[$tipo] = $fila ? (int) $fila->total : 0;
        }

        return $resultado;
    }

    /**
     * Agrupa asignaciones por tipo de activo.
     */
    private function contarTiposDeAsignaciones($asignaciones): array
    {
        return $asignaciones
            ->groupBy(fn ($a) => $a->equipo?->tipoActivo?->nombre ?? 'Sin tipo')
            ->map->count()
            ->toArray();
    }

    /**
     * Suma los valores de las claves dadas.
     */
    private function sumar(array $mapa, array $claves): int
    {
        return array_sum(array_intersect_key($mapa, array_flip($claves)));
    }
}
