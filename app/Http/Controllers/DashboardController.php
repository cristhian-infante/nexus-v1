<?php

namespace App\Http\Controllers;

use App\Models\Asignacion;
use App\Models\Equipo;
use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(
        private DashboardService $dashboard
    ) {}

    public function index(Request $request)
    {
        $user = auth()->user();

        return Inertia::render('dashboard/index', [
            ...$this->dashboard->datosParaUsuario($user),
            // Tabla del estado elegido en las tarjetas del inventario (?estado=ASIGNADO)
            'detalleEstado' => fn () => $this->dashboard->equiposPorEstado($user, $request->query('estado'), $request->query('buscar')),
        ]);
    }

    public function showEquipo(string $etiqueta)
    {
        $user = auth()->user();

        $puedeVerGlobal = $user->hasAnyRole([
            'Super Administrador',
            'Administrador',
            'Gerente TI',
            'Jefe TI',
            'Coordinador Infraestructura',
            'Analista Infraestructura',
            'Asistente Infraestructura',
        ]);

        // ✅ Cargar el equipo con relaciones
        $equipo = Equipo::with([
            'tipoActivo',
            'fabricante',
            'modelo',
            'software',
            'empresa',
            'sede',
            'evidencias',
            'asignaciones.persona',
            'asignaciones.evidencias',
        ])
            ->where('etiqueta', $etiqueta)
            ->firstOrFail();
        $equipo->append(Equipo::SOFTWARE_APPENDS);

        // 🔒 Verificación de acceso para empleados
        if (! $puedeVerGlobal) {
            $tieneAsignacion = Asignacion::where('equipo_id', $equipo->id)
                ->where('persona_id', $user->persona_id)
                ->exists();

            if (! $tieneAsignacion) {
                abort(403, 'No tienes acceso a este equipo');
            }

            // ✅ Filtrar asignaciones
            $asignacionesFiltradas = $equipo->asignaciones
                ->filter(fn ($a) => $a->persona_id === $user->persona_id)
                ->values();

            $equipo->setRelation('asignaciones', $asignacionesFiltradas);

            // ✅ Filtrar evidencias del equipo
            $idsAsignacionesUsuario = $asignacionesFiltradas->pluck('id')->toArray();

            $evidenciasFiltradas = $equipo->evidencias
                ->filter(function ($ev) use ($idsAsignacionesUsuario) {
                    // Sin asignación → es del equipo (registro, mantenimiento, etc.)
                    if (empty($ev->asignacion_id)) {
                        return true;
                    }

                    // Con asignación → solo si es del usuario
                    return in_array($ev->asignacion_id, $idsAsignacionesUsuario);
                })
                ->values();

            $equipo->setRelation('evidencias', $evidenciasFiltradas);
        }

        return Inertia::render('dashboard/show', [
            'equipo' => $equipo,
            'usuario_actual' => $user->persona ? [
                'id' => $user->persona->id,
                'nombres' => $user->persona->nombres,
                'apellidos' => $user->persona->apellidos,
                'nombre_completo' => $user->persona->nombre_completo,
            ] : null,
        ]);
    }
}
