<?php

use App\Enums\TipoSoftware;
use App\Http\Controllers\Actas\ActaController;
use App\Http\Controllers\Auth\ForcePasswordController;
use App\Http\Controllers\Auth\MicrosoftLoginController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Inventario\AsignacionController;
use App\Http\Controllers\Inventario\CalidadDatosController;
use App\Http\Controllers\Inventario\EquipoController;
use App\Http\Controllers\Inventario\EvidenciaController;
use App\Http\Controllers\Inventario\FabricanteController;
use App\Http\Controllers\Inventario\FirmaUsuarioController;
use App\Http\Controllers\Inventario\ModeloController;
use App\Http\Controllers\Inventario\RevisionMacController;
use App\Http\Controllers\Inventario\TipoActivoController;
use App\Http\Controllers\Inventario\VentaController;
use App\Http\Controllers\NotificacionController;
use App\Http\Controllers\Operaciones\CompraController;
use App\Http\Controllers\Operaciones\TipoCambioController;
use App\Http\Controllers\Operaciones\VacacionesController;
use App\Http\Controllers\Organizacion\PersonaController;
use App\Http\Controllers\Seguridad\RoleController;
use App\Http\Controllers\Seguridad\SincronizacionEntraController;
use App\Http\Controllers\Seguridad\UsuariosController;
use App\Http\Controllers\Software\LicenciaController;
use App\Http\Controllers\Software\SoftwareController;
use App\Http\Controllers\Solicitudes\AreaController;
use App\Http\Controllers\Solicitudes\SolicitudController;
use App\Http\Controllers\Tickets\CatalogoController;
use App\Http\Controllers\Tickets\ReporteController;
use App\Http\Controllers\Tickets\TicketController;
use App\Http\Controllers\UploadController;
use Illuminate\Support\Facades\Route;

// Evidencias, firmas y actas: solo con sesión iniciada (no hay enlace público en public/uploads)
Route::get('/uploads/{path}', [UploadController::class, 'show'])->middleware('auth')->where('path', '.*')->name('uploads.show');
Route::inertia('/', 'welcome')->name('home');

// ============================================================
// LOGIN CON MICROSOFT (Entra ID)
// La URL de callback debe registrarse igual en Entra: MICROSOFT_REDIRECT_URI
// ============================================================
Route::middleware('guest')->prefix('auth/microsoft')->name('auth.microsoft.')->group(function () {
    Route::get('redirect', [MicrosoftLoginController::class, 'redirect'])->name('redirect');
    Route::get('callback', [MicrosoftLoginController::class, 'callback'])->name('callback');
});

// ============================================================
// GRUPO 1: Rutas accesibles CON must_change_password = true
// ============================================================
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('password/force-change', [ForcePasswordController::class, 'show'])->name('password.force-change');
    Route::post('password/force-change', [ForcePasswordController::class, 'update'])->name('password.force-change.update');
});

// ============================================================
// GRUPO 2: Rutas que REQUIEREN contraseña ya cambiada
// ============================================================
Route::middleware(['auth', 'verified', 'password.changed'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Campana de notificaciones (cabecera)
    Route::prefix('notificaciones')->name('notificaciones.')->controller(NotificacionController::class)->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('leer-todas', 'marcarTodas')->name('leer-todas');
        Route::post('{notificacion}/leer', 'marcarLeida')->name('leer')->whereUuid('notificacion');
    });
    Route::get('dashboard/equipos/{equipo}', [DashboardController::class, 'showEquipo'])->name('dashboard.equipos.show');

    Route::prefix('seguridad')->name('seguridad.')->group(function () {
        // ============================================
        // USUARIOS
        // ============================================

        // 1. Rutas estáticas personalizadas PRIMERO
        Route::get('usuarios/papelera', [UsuariosController::class, 'trashed'])->name('usuarios.trashed');
        Route::post('usuarios/sincronizar-entra', SincronizacionEntraController::class)->name('usuarios.sincronizar-entra');

        // 2. Rutas personalizadas con parámetros específicos ANTES del resource (o bien ordenadas)
        Route::patch('usuarios/{usuario}/cambiar-estado', [UsuariosController::class, 'toggleStatus'])->name('usuarios.cambiar-estado');
        Route::patch('usuarios/{usuario}/restaurar', [UsuariosController::class, 'restore'])->name('usuarios.restaurar');
        Route::delete('usuarios/{usuario}/eliminar-definitivo', [UsuariosController::class, 'forceDelete'])->name('usuarios.eliminar-definitivo');

        // 3. El resource al FINAL para que no devore las rutas de arriba
        Route::resource('usuarios', UsuariosController::class)->names('usuarios');

        // ============================================
        // PERSONAS
        // ============================================
        Route::get('personas/search', [PersonaController::class, 'search'])->name('personas.search');

        // ============================================
        // ROLES
        // ============================================
        Route::get('roles', [RoleController::class, 'index'])->name('roles.index');
        Route::post('roles', [RoleController::class, 'store'])->name('roles.store');
        Route::put('roles/{role}', [RoleController::class, 'update'])->name('roles.update');
        Route::delete('roles/{role}', [RoleController::class, 'destroy'])->name('roles.destroy');

        Route::put('usuarios/{usuario}/roles', [UsuariosController::class, 'asignarRoles'])
            ->name('usuarios.asignarRoles');
    });

    Route::prefix('inventario')->name('inventario.')->group(function () {
        // ============================================
        // FABRICANTES
        // ============================================
        Route::get('fabricantes/papelera', [FabricanteController::class, 'trashed'])->name('fabricantes.trashed');
        Route::resource('fabricantes', FabricanteController::class)->names('fabricantes');

        Route::patch('fabricantes/{fabricante}/cambiar-estado', [FabricanteController::class, 'toggleStatus'])->name('fabricantes.cambiar-estado');
        Route::patch('fabricantes/{fabricante}/restaurar', [FabricanteController::class, 'restore'])->name('fabricantes.restaurar');
        Route::delete('fabricantes/{fabricante}/eliminar-definitivo', [FabricanteController::class, 'forceDelete'])->name('fabricantes.eliminar-definitivo');

        // ============================================
        // TIPO ACTIVOS
        // ============================================
        Route::get('tipo-activos/papelera', [TipoActivoController::class, 'trashed'])->name('tipo-activos.trashed');
        Route::resource('tipo-activos', TipoActivoController::class)->names('tipo-activos');

        Route::patch('tipo-activos/{tipoActivo}/cambiar-estado', [TipoActivoController::class, 'toggleStatus'])->name('tipo-activos.cambiar-estado');
        Route::patch('tipo-activos/{tipoActivo}/restaurar', [TipoActivoController::class, 'restore'])->name('tipo-activos.restaurar');
        Route::delete('tipo-activos/{tipoActivo}/eliminar-definitivo', [TipoActivoController::class, 'forceDelete'])->name('tipo-activos.eliminar-definitivo');

        // ============================================
        // MODELOS
        // ============================================
        Route::get('modelos/papelera', [ModeloController::class, 'trashed'])->name('modelos.trashed');
        Route::resource('modelos', ModeloController::class)->names('modelos');

        Route::patch('modelos/{modelo}/cambiar-estado', [ModeloController::class, 'toggleStatus'])->name('modelos.cambiar-estado');
        Route::patch('modelos/{modelo}/restaurar', [ModeloController::class, 'restore'])->name('modelos.restaurar');
        Route::delete('modelos/{modelo}/eliminar-definitivo', [ModeloController::class, 'forceDelete'])->name('modelos.eliminar-definitivo');

        // Sistemas operativos y antivirus → ver grupo SOFTWARE (/software/{tipo})

        // ============================================
        // EQUIPOS
        // ============================================
        Route::get('equipos/papelera', [EquipoController::class, 'trashed'])->name('equipos.trashed');
        Route::get('equipos/ultima-etiqueta', [EquipoController::class, 'ultimaEtiqueta'])->name('equipos.ultima-etiqueta');
        Route::get('equipos/etiquetas', [EquipoController::class, 'etiquetas'])->name('equipos.etiquetas');
        Route::get('equipos/exportar', [EquipoController::class, 'exportar'])->name('equipos.exportar');
        Route::get('calidad-datos', [CalidadDatosController::class, 'index'])->name('calidad-datos');
        Route::get('equipos/revision-mac', [RevisionMacController::class, 'index'])->name('equipos.revision-mac');
        Route::patch('equipos/{equipo}/mac', [RevisionMacController::class, 'update'])->name('equipos.mac.update');
        Route::patch('equipos/{equipo}/cambiar-estado', [EquipoController::class, 'toggleStatus'])->name('equipos.cambiar-estado');
        Route::post('equipos/{equipo}/vender', [VentaController::class, 'store'])->name('equipos.vender');
        Route::patch('equipos/{equipo}/restaurar', [EquipoController::class, 'restore'])->name('equipos.restaurar');
        Route::delete('equipos/{equipo}/eliminar-definitivo', [EquipoController::class, 'forceDelete'])->name('equipos.eliminar-definitivo');

        Route::post('equipos/{equipo}/configuraciones', [EquipoController::class, 'StoreChecklistSeguridad'])->name('equipos.configuraciones.store');
        Route::put('equipos/{equipo}/configuraciones', [EquipoController::class, 'updateChecklistSeguridad'])->name('equipos.configuraciones.update');
        Route::resource('equipos', EquipoController::class)->names('equipos');

        // ============================================
        // ASIGNACIONES
        // ============================================
        Route::get('asignaciones/papelera', [AsignacionController::class, 'trashed'])->name('asignaciones.trashed');

        Route::get('asignaciones/{asignacion}/devolver', [AsignacionController::class, 'formularioDevolucion'])->name('asignaciones.devolver.form');
        Route::post('asignaciones/{asignacion}/devolver', [AsignacionController::class, 'devolver'])->name('asignaciones.devolver.store');

        Route::post('asignaciones/asignar-equipo', [AsignacionController::class, 'asignarEquipo'])->name('asignaciones.asignar-equipo');

        Route::patch('asignaciones/{asignacion}/cambiar-estado', [AsignacionController::class, 'toggleStatus'])->name('asignaciones.cambiar-estado');

        Route::resource('asignaciones', AsignacionController::class)->names('asignaciones')->parameters(['asignaciones' => 'asignacion']);
        Route::get('asignaciones/verificar-activa/{personaId}', [AsignacionController::class, 'verificarAsignacionActiva'])->name('asignaciones.verificar-activa');
        Route::patch('asignaciones/{asignacion}/restaurar', [AsignacionController::class, 'restore'])->name('asignaciones.restaurar');
        Route::delete('asignaciones/{asignacion}/eliminar-definitivo', [AsignacionController::class, 'forceDelete'])->name('asignaciones.eliminar-definitivo');

        // ============================================
        // EVIDENCIAS
        // ============================================
        Route::prefix('evidencias')->name('evidencias.')->group(function () {
            Route::post('/', [EvidenciaController::class, 'store'])->name('store');
            Route::get('/equipo/{equipoId}', [EvidenciaController::class, 'getByEquipo'])->name('by-equipo');
            Route::delete('/{id}', [EvidenciaController::class, 'destroy'])->name('destroy');
        });

        // ============================================
        // ACTAS
        // ============================================
        Route::prefix('actas')->name('actas.')->group(function () {
            // Bandeja del usuario
            Route::get('/', [ActaController::class, 'index'])->name('index');

            // Panel admin (con permiso especial)
            Route::get('admin', [ActaController::class, 'adminIndex'])
                ->middleware('permission:inventario.actas.ver-todas')
                ->name('admin.index');

            // Acciones sobre un acta
            Route::get('{acta}', [ActaController::class, 'show'])->name('show');
            Route::post('{acta}/aprobar', [ActaController::class, 'aprobar'])->name('aprobar');
            Route::post('{acta}/rechazar', [ActaController::class, 'rechazar'])->name('rechazar');
            Route::post('{acta}/regenerar', [ActaController::class, 'regenerar'])->name('regenerar');
            Route::post('{acta}/anular-venta', [VentaController::class, 'anular'])->name('anular-venta');
            Route::get('{acta}/pdf', [ActaController::class, 'descargarPdf'])->name('pdf');
            // // ⚠️ SOLO DESARROLLO — previsualizar el Blade como HTML
            // Route::get('{acta}/preview', function (App\Models\Acta $acta) {
            //     $acta->load(['evidencias', 'firmas.firmante', 'creador']);
            //     return view('pdf.acta', ['acta' => $acta]);
            // })->name('preview');
        });
        // ============================================
        // FIRMAS DE USUARIOS TI
        // ============================================
        Route::get('firmas-usuarios/buscar-usuarios', [FirmaUsuarioController::class, 'buscarUsuarios'])->name('firmas-usuarios.buscar-usuarios');
        Route::get('firmas-usuarios/papelera', [FirmaUsuarioController::class, 'trashed'])->name('firmas-usuarios.trashed');
        Route::patch('firmas-usuarios/{firmaUsuario}/cambiar-estado', [FirmaUsuarioController::class, 'cambiarEstado'])->name('firmas-usuarios.cambiar-estado');
        Route::patch('firmas-usuarios/{id}/restaurar', [FirmaUsuarioController::class, 'restore'])->name('firmas-usuarios.restaurar');
        Route::resource('firmas-usuarios', FirmaUsuarioController::class)->names('firmas-usuarios')->parameters(['firmas-usuarios' => 'firmaUsuario']);

    });

    Route::prefix('operaciones')->name('operaciones.')->group(function () {
        // ============================================
        // SOLICITUDES
        // ============================================
        // ============================================
        // VACACIONES
        // ============================================
        // El colaborador ve las suyas y sube su formato; los permisos van en VacacionPolicy
        Route::controller(VacacionesController::class)->prefix('vacaciones')->name('vacaciones.')->group(function () {
            Route::get('/', 'index')->name('index');
            Route::get('mias', 'mias')->name('mias');
            Route::post('/', 'store')->name('store');
            Route::get('{vacacion}', 'show')->name('show')->whereNumber('vacacion');
            Route::put('{vacacion}', 'update')->name('update')->whereNumber('vacacion');
            Route::delete('{vacacion}', 'destroy')->name('destroy')->whereNumber('vacacion');
            Route::post('{vacacion}/formato', 'subirFormato')->name('formato.subir')->whereNumber('vacacion');
            Route::get('{vacacion}/formato', 'descargarFormato')->name('formato.descargar')->whereNumber('vacacion');
            Route::post('{vacacion}/aprobar', 'aprobar')->name('aprobar')->whereNumber('vacacion');
            Route::post('{vacacion}/observar', 'observar')->name('observar')->whereNumber('vacacion');
            Route::post('{vacacion}/anular', 'anular')->name('anular')->whereNumber('vacacion');
            Route::post('{vacacion}/liquidar', 'liquidar')->name('liquidar')->whereNumber('vacacion');
            Route::post('{vacacion}/negras', 'negras')->name('negras')->whereNumber('vacacion');
        });
        // ============================================
        // TIPO DE CAMBIO
        // ============================================
        Route::post('tipo-cambio/quick-store', [TipoCambioController::class, 'quickStore'])->name('tipoCambio.quickStore');

        // ============================================
        // COMPRAS
        // ============================================
        Route::get('compras/papelera', [CompraController::class, 'trashed'])->name('compras.trashed');
        // Route::get('compras-equipos-disponibles', [CompraController::class, 'equiposDisponibles'])->name('compras.equipos-disponibles');
        Route::post('compras/{compra}/restore', [CompraController::class, 'restore'])->name('compras.restore')->withTrashed();
        Route::delete('compras/{compra}/force-delete', [CompraController::class, 'forceDelete'])->name('compras.force-delete')->withTrashed();
        Route::resource('compras', CompraController::class);
    });

    // ============================================
    // LICENCIAS DE SOFTWARE
    // (antes del grupo software/{tipo}; "licencias" no coincide con sus tipos, así que no chocan)
    // ============================================
    Route::prefix('software/licencias')
        ->name('licencias.')
        ->where(['licencia' => '[0-9]+'])
        ->controller(LicenciaController::class)
        ->group(function () {
            Route::get('/', 'index')->name('index');
            Route::get('papelera', 'trashed')->name('trashed');
            Route::post('/', 'store')->name('store');
            Route::put('{licencia}', 'update')->name('update');
            Route::delete('{licencia}', 'destroy')->name('destroy');
            Route::patch('{licencia}/cambiar-estado', 'toggleStatus')->name('cambiar-estado');
            Route::get('{licencia}/clave', 'revelarClave')->name('clave');
            Route::get('{licencia}/equipos', 'equipos')->name('equipos');
            Route::get('{licencia}/equipos/candidatos', 'candidatos')->name('equipos.candidatos');
            Route::post('{licencia}/equipos', 'asignarEquipos')->name('equipos.asignar');
            Route::delete('{licencia}/equipos/{equipo}', 'liberarEquipo')->name('equipos.liberar');
            Route::patch('{licencia}/restaurar', 'restore')->name('restaurar')->withTrashed();
            Route::delete('{licencia}/eliminar-definitivo', 'forceDelete')->name('eliminar-definitivo')->withTrashed();
        });

    // ============================================
    // SOFTWARE (sistemas operativos, antivirus, aplicaciones)
    // /software/{tipo} → tipo: sistemas-operativos | antivirus | aplicaciones
    // Los permisos se validan por tipo en SoftwareController::autorizar()
    // ============================================
    Route::prefix('software/{tipo}')
        ->name('software.')
        ->where(['tipo' => TipoSoftware::patronSlugs(), 'software' => '[0-9]+'])
        ->controller(SoftwareController::class)
        ->group(function () {
            Route::get('/', 'index')->name('index');
            Route::get('papelera', 'trashed')->name('trashed');
            Route::post('/', 'store')->name('store');
            Route::put('{software}', 'update')->name('update');
            Route::delete('{software}', 'destroy')->name('destroy');
            Route::patch('{software}/cambiar-estado', 'toggleStatus')->name('cambiar-estado');
            Route::patch('{software}/restaurar', 'restore')->name('restaurar')->withTrashed();
            Route::delete('{software}/eliminar-definitivo', 'forceDelete')->name('eliminar-definitivo')->withTrashed();
        });

    // ============================================
    // MESA DE AYUDA - TICKETS
    // Los permisos dependen del ticket: se validan en TicketPolicy
    // ============================================
    Route::prefix('soporte/tickets')
        ->name('soporte.tickets.')
        ->where(['ticket' => '[0-9]+', 'adjunto' => '[0-9]+'])
        ->controller(TicketController::class)
        ->group(function () {
            Route::get('/', 'index')->name('index');
            Route::get('nuevo', 'create')->name('create');
            Route::get('equipos', 'buscarEquipos')->name('equipos');
            Route::post('/', 'store')->name('store');
            Route::get('{ticket}', 'show')->name('show');
            Route::patch('{ticket}', 'update')->name('update');
            Route::post('{ticket}/tomar', 'tomar')->name('tomar');
            Route::post('{ticket}/asignar', 'asignar')->name('asignar');
            Route::post('{ticket}/comentarios', 'comentar')->name('comentar');
            Route::post('{ticket}/confirmar', 'confirmar')->name('confirmar');
            Route::post('{ticket}/reabrir', 'reabrir')->name('reabrir');
            Route::get('{ticket}/adjuntos/{adjunto}', 'descargarAdjunto')->name('adjuntos.show');
        });

    // ============================================
    // MESA DE AYUDA - SOLICITUDES DE ACCESOS Y EQUIPOS
    // Los permisos dependen de la solicitud: se validan en SolicitudPolicy
    // ============================================
    Route::prefix('soporte/solicitudes')
        ->name('soporte.solicitudes.')
        ->where(['solicitud' => '[0-9]+', 'asignacion' => '[0-9]+', 'area' => '[0-9]+'])
        ->group(function () {
            Route::get('areas', [AreaController::class, 'index'])->name('areas.index');
            Route::post('areas', [AreaController::class, 'store'])->name('areas.store');
            Route::post('areas/sincronizar-ad', [AreaController::class, 'sincronizarAd'])->name('areas.sincronizar-ad');
            Route::put('areas/{area}', [AreaController::class, 'update'])->name('areas.update');
            Route::delete('areas/{area}', [AreaController::class, 'destroy'])->name('areas.destroy');

            Route::controller(SolicitudController::class)->group(function () {
                Route::get('/', 'index')->name('index');
                Route::get('nueva', 'create')->name('create');
                Route::post('/', 'store')->name('store');
                Route::get('{solicitud}', 'show')->name('show');
                Route::post('{solicitud}/aprobar', 'aprobar')->name('aprobar');
                Route::post('{solicitud}/rechazar', 'rechazar')->name('rechazar');
                Route::post('{solicitud}/cancelar', 'cancelar')->name('cancelar');
                Route::post('{solicitud}/tomar', 'tomar')->name('tomar');
                Route::post('{solicitud}/completar', 'completar')->name('completar');
                Route::post('{solicitud}/asignaciones/{asignacion}', 'vincularAsignacion')->name('asignaciones.vincular');
                Route::delete('{solicitud}/asignaciones/{asignacion}', 'desvincularAsignacion')->name('asignaciones.desvincular');
            });
        });

    // Reportes de la mesa de ayuda (permiso soporte.reportes.ver en el controlador)
    Route::get('soporte/reportes', [ReporteController::class, 'index'])->name('soporte.reportes.index');
    Route::get('soporte/reportes/excel', [ReporteController::class, 'exportar'])->name('soporte.reportes.excel');

    // Catálogos de la mesa de ayuda (permiso soporte.catalogos.gestionar en el controlador)
    Route::prefix('soporte/catalogos')
        ->name('soporte.catalogos.')
        ->where(['categoria' => '[0-9]+', 'modulo' => '[0-9]+', 'aplicacion' => '[0-9]+', 'zona' => '[0-9]+', 'sede' => '[0-9]+', 'tecnico' => '[0-9]+'])
        ->controller(CatalogoController::class)
        ->group(function () {
            Route::get('/', 'index')->name('index');

            Route::post('categorias', 'storeCategoria')->name('categorias.store');
            Route::put('categorias/{categoria}', 'updateCategoria')->name('categorias.update');
            Route::patch('categorias/{categoria}/cambiar-estado', 'toggleCategoria')->name('categorias.cambiar-estado');
            Route::delete('categorias/{categoria}', 'destroyCategoria')->name('categorias.destroy');

            Route::post('modulos-siga', 'storeModulo')->name('modulos.store');
            Route::put('modulos-siga/{modulo}', 'updateModulo')->name('modulos.update');
            Route::patch('modulos-siga/{modulo}/cambiar-estado', 'toggleModulo')->name('modulos.cambiar-estado');
            Route::delete('modulos-siga/{modulo}', 'destroyModulo')->name('modulos.destroy');

            Route::post('aplicaciones', 'storeAplicacion')->name('aplicaciones.store');
            Route::put('aplicaciones/{aplicacion}', 'updateAplicacion')->name('aplicaciones.update');
            Route::patch('aplicaciones/{aplicacion}/cambiar-estado', 'toggleAplicacion')->name('aplicaciones.cambiar-estado');
            Route::delete('aplicaciones/{aplicacion}', 'destroyAplicacion')->name('aplicaciones.destroy');

            Route::post('zonas', 'storeZona')->name('zonas.store');
            Route::put('zonas/{zona}', 'updateZona')->name('zonas.update');
            Route::delete('zonas/{zona}', 'destroyZona')->name('zonas.destroy');
            Route::patch('sedes/{sede}/zona', 'zonaSede')->name('sedes.zona');

            Route::put('tecnicos/{tecnico}', 'coberturaTecnico')->name('tecnicos.cobertura');
            Route::put('tiempos', 'updateSlas')->name('slas.update');
        });

});

require __DIR__.'/settings.php';
