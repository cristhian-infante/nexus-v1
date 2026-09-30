<?php

namespace App\Http\Controllers\Tickets;

use App\Http\Controllers\Controller;
use App\Http\Requests\Tickets\AplicacionInternaRequest;
use App\Http\Requests\Tickets\CoberturaTecnicoRequest;
use App\Http\Requests\Tickets\ModuloSigaRequest;
use App\Http\Requests\Tickets\TicketCategoriaRequest;
use App\Http\Requests\Tickets\TicketSlaRequest;
use App\Http\Requests\Tickets\ZonaRequest;
use App\Models\AplicacionInterna;
use App\Models\ModuloSiga;
use App\Models\Sede;
use App\Models\TicketCategoria;
use App\Models\User;
use App\Models\Zona;
use App\Services\Tickets\CatalogoService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Catálogos de la mesa de ayuda. Cambiar una categoría o el responsable de una app no requiere
 * un despliegue: se hace desde aquí.
 */
class CatalogoController extends Controller implements HasMiddleware
{
    public function __construct(
        protected CatalogoService $service,
    ) {}

    public static function middleware(): array
    {
        return [
            new Middleware('permission:soporte.catalogos.gestionar'),
        ];
    }

    public function index(): Response
    {
        return Inertia::render('soporte/catalogos/Index', $this->service->listar());
    }

    // =========================================================
    //  CATEGORÍAS
    // =========================================================

    public function storeCategoria(TicketCategoriaRequest $request): RedirectResponse
    {
        $this->service->crear(TicketCategoria::class, $request->validated());

        return $this->toast('Categoría creada.');
    }

    public function updateCategoria(TicketCategoriaRequest $request, TicketCategoria $categoria): RedirectResponse
    {
        $this->service->actualizar($categoria, $request->validated());

        return $this->toast('Categoría actualizada.');
    }

    public function toggleCategoria(TicketCategoria $categoria): RedirectResponse
    {
        return $this->alternar($categoria, 'Categoría activada.', 'Categoría desactivada.');
    }

    public function destroyCategoria(TicketCategoria $categoria): RedirectResponse
    {
        $this->service->eliminar($categoria);

        return $this->toast('Categoría eliminada.');
    }

    // =========================================================
    //  MÓDULOS DE SIGA
    // =========================================================

    public function storeModulo(ModuloSigaRequest $request): RedirectResponse
    {
        $this->service->crear(ModuloSiga::class, $request->validated());

        return $this->toast('Módulo creado.');
    }

    public function updateModulo(ModuloSigaRequest $request, ModuloSiga $modulo): RedirectResponse
    {
        $this->service->actualizar($modulo, $request->validated());

        return $this->toast('Módulo actualizado.');
    }

    public function toggleModulo(ModuloSiga $modulo): RedirectResponse
    {
        return $this->alternar($modulo, 'Módulo activado.', 'Módulo desactivado.');
    }

    public function destroyModulo(ModuloSiga $modulo): RedirectResponse
    {
        $this->service->eliminar($modulo);

        return $this->toast('Módulo eliminado.');
    }

    // =========================================================
    //  APLICACIONES INTERNAS
    // =========================================================

    public function storeAplicacion(AplicacionInternaRequest $request): RedirectResponse
    {
        $this->service->crear(AplicacionInterna::class, $request->validated());

        return $this->toast('Aplicación creada.');
    }

    public function updateAplicacion(AplicacionInternaRequest $request, AplicacionInterna $aplicacion): RedirectResponse
    {
        $this->service->actualizar($aplicacion, $request->validated());

        return $this->toast('Aplicación actualizada.');
    }

    public function toggleAplicacion(AplicacionInterna $aplicacion): RedirectResponse
    {
        return $this->alternar($aplicacion, 'Aplicación activada.', 'Aplicación desactivada.');
    }

    public function destroyAplicacion(AplicacionInterna $aplicacion): RedirectResponse
    {
        $this->service->eliminar($aplicacion);

        return $this->toast('Aplicación eliminada.');
    }

    // =========================================================
    //  ZONAS Y SEDES
    // =========================================================

    public function storeZona(ZonaRequest $request): RedirectResponse
    {
        Zona::create($request->validated());

        return $this->toast('Zona creada.');
    }

    public function updateZona(ZonaRequest $request, Zona $zona): RedirectResponse
    {
        $zona->update($request->validated());

        return $this->toast('Zona actualizada.');
    }

    /** Sus sedes quedan sin zona (se reparten solo a técnicos que cubren todas). */
    public function destroyZona(Zona $zona): RedirectResponse
    {
        $zona->delete();

        return $this->toast('Zona eliminada.');
    }

    public function zonaSede(Request $request, Sede $sede): RedirectResponse
    {
        $datos = $request->validate(['zona_id' => ['nullable', 'integer', Rule::exists('zonas', 'id')]]);
        $this->service->asignarZona($sede, $datos['zona_id'] ?? null);

        return $this->toast("Zona de {$sede->nombre} actualizada.");
    }

    // =========================================================
    //  TÉCNICOS Y TIEMPOS
    // =========================================================

    public function coberturaTecnico(CoberturaTecnicoRequest $request, User $tecnico): RedirectResponse
    {
        $this->service->guardarCobertura($tecnico, $request->validated());

        return $this->toast("Cobertura de {$tecnico->name} guardada.");
    }

    public function updateSlas(TicketSlaRequest $request): RedirectResponse
    {
        $this->service->guardarSlas($request->validated('slas'));

        return $this->toast('Tiempos de atención guardados. Aplican a los tickets nuevos y a los que cambien de prioridad.');
    }

    // =========================================================

    private function alternar(Model $registro, string $siActiva, string $siDesactiva): RedirectResponse
    {
        $this->service->cambiarEstado($registro);

        return $this->toast($registro->estado ? $siActiva : $siDesactiva);
    }

    private function toast(string $mensaje): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => $mensaje]);

        return back();
    }
}
