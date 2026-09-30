<?php

namespace App\Http\Controllers\Software;

use App\Enums\TipoSoftware;
use App\Http\Controllers\Controller;
use App\Http\Requests\Software\StoreSoftwareRequest;
use App\Http\Requests\Software\UpdateSoftwareRequest;
use App\Models\Software;
use App\Services\Software\SoftwareService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Un solo controlador para sistemas operativos y aplicaciones (los antivirus son aplicaciones).
 * El tipo llega por la URL (/software/{tipo}) y define los permisos:
 *   /software/sistemas-operativos/... → inventario.sistemas-operativos.*
 *   /software/aplicaciones/...        → inventario.aplicaciones.*
 */
class SoftwareController extends Controller
{
    public function __construct(
        protected SoftwareService $service,
    ) {}

    // =========================================================
    //  LECTURA
    // =========================================================

    public function index(Request $request, string $tipo): Response
    {
        $tipoSoftware = $this->autorizar($tipo, 'ver');

        return Inertia::render('software/Index', [
            ...$this->service->listar($tipoSoftware, $request),
            ...$this->metaTipo($tipoSoftware),
        ]);
    }

    public function trashed(Request $request, string $tipo): Response
    {
        $tipoSoftware = $this->autorizar($tipo, 'ver-papelera');

        return Inertia::render('software/trashed/Index', [
            ...$this->service->listarEliminados($tipoSoftware, $request),
            ...$this->metaTipo($tipoSoftware),
        ]);
    }

    // =========================================================
    //  ESCRITURA
    // =========================================================

    public function store(StoreSoftwareRequest $request, string $tipo): RedirectResponse
    {
        $tipoSoftware = $this->autorizar($tipo, 'crear');

        $software = $this->service->crear($tipoSoftware, $request->validated());

        return $this->toast("\"{$software->nombre}\" se registró correctamente.");
    }

    public function update(UpdateSoftwareRequest $request, string $tipo, Software $software): RedirectResponse
    {
        $this->autorizar($tipo, 'editar', $software);

        $this->service->actualizar($software, $request->validated());

        return $this->toast("\"{$software->nombre}\" se actualizó correctamente.");
    }

    public function toggleStatus(string $tipo, Software $software): RedirectResponse
    {
        $this->autorizar($tipo, 'cambiar-estado', $software);

        $this->service->cambiarEstado($software);

        return $this->toast($software->estado
            ? "\"{$software->nombre}\" se activó."
            : "\"{$software->nombre}\" se desactivó.");
    }

    public function destroy(string $tipo, Software $software): RedirectResponse
    {
        $this->autorizar($tipo, 'eliminar', $software);

        $this->service->eliminar($software);

        return $this->toast("\"{$software->nombre}\" se envió a la papelera.");
    }

    public function restore(string $tipo, Software $software): RedirectResponse
    {
        $this->autorizar($tipo, 'restaurar', $software);

        $this->service->restaurar($software);

        return $this->toast("\"{$software->nombre}\" se restauró correctamente.");
    }

    public function forceDelete(string $tipo, Software $software): RedirectResponse
    {
        $this->autorizar($tipo, 'eliminar-definitivo', $software);

        $nombre = $software->nombre;
        $this->service->eliminarDefinitivo($software);

        return $this->toast("\"{$nombre}\" se eliminó permanentemente.");
    }

    // =========================================================
    //  HELPERS
    // =========================================================

    /**
     * Valida el permiso según el tipo de la URL y que el registro pertenezca a ese tipo
     * (evita editar un sistema operativo desde /software/aplicaciones/{id}).
     */
    private function autorizar(string $slug, string $accion, ?Software $software = null): TipoSoftware
    {
        $tipo = TipoSoftware::fromSlug($slug);

        abort_unless(request()->user()?->can($tipo->permiso($accion)), 403);
        abort_if($software && $software->tipo !== $tipo, 404);

        return $tipo;
    }

    private function metaTipo(TipoSoftware $tipo): array
    {
        return [
            'titulo' => $tipo->etiquetaPlural(),
            'tipoActual' => $tipo->value,
            'slug' => $tipo->slug(),
            'etiqueta' => $tipo->etiqueta(),
            'arquitecturas' => Software::ARQUITECTURAS,
            'opcionesAplicacion' => $tipo === TipoSoftware::Aplicacion ? [
                'criticidades' => Software::CRITICIDADES,
                'tipos' => Software::TIPOS_APLICACION,
                'ciclosVida' => Software::CICLOS_VIDA,
                'infraestructuras' => Software::INFRAESTRUCTURAS,
                'despliegues' => Software::MECANISMOS_DESPLIEGUE,
            ] : null,
        ];
    }

    private function toast(string $mensaje, string $tipo = 'success'): RedirectResponse
    {
        Inertia::flash('toast', [
            'type' => $tipo,
            'message' => $mensaje,
        ]);

        return back();
    }
}
