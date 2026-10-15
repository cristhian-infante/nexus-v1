<?php

use App\Models\Acta;
use App\Models\Asignacion;
use App\Models\Empresa;
use App\Models\Equipo;
use App\Models\Firma;
use App\Models\FirmaUsuario;
use App\Models\Persona;
use App\Models\User;
use Illuminate\Support\Facades\File;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    $this->general = storage_path('framework/testing/archivos-'.uniqid());
    File::ensureDirectoryExists("{$this->general}/publico/firmas");
    File::ensureDirectoryExists("{$this->general}/publico/firmas_usuarios");
    File::ensureDirectoryExists("{$this->general}/publico/evidencias");
    File::ensureDirectoryExists("{$this->general}/privado/tickets/1");
    File::put("{$this->general}/publico/firmas/OSFENT0001_firma.png", 'png');
    File::put("{$this->general}/publico/firmas_usuarios/luis_firma.png", 'png');
    File::put("{$this->general}/publico/evidencias/foto.png", 'png');
    File::put("{$this->general}/privado/tickets/1/captura.png", 'secreto');

    config([
        'filesystems.disks.uploads.root' => "{$this->general}/publico",
        'filesystems.disks.uploads_privados.root' => "{$this->general}/privado",
    ]);
});

afterEach(fn () => File::deleteDirectory($this->general));

/** Acta con la firma del beneficiario guardada en firmas/OSFENT0001_firma.png; devuelve el usuario beneficiario. */
function actaFirmada(): User
{
    $empresa = Empresa::create(['razon_social' => 'OCEANO SEAFOOD S.A.', 'ruc' => '20600581768', 'abreviatura' => 'OSF']);
    $persona = Persona::create(['numero_documento' => '44556677', 'nombres' => 'Ana', 'apellidos' => 'Paz', 'empresa_id' => $empresa->id]);
    $equipo = Equipo::create(['etiqueta' => 'OSF-LAP-0001']);
    $asignacion = Asignacion::create(['equipo_id' => $equipo->id, 'persona_id' => $persona->id, 'fecha_asignacion' => now()]);
    $acta = Acta::create(['asignacion_id' => $asignacion->id, 'tipo_documento' => 'ENTREGA', 'codigo_documento' => 'OSFENT0001']);
    Firma::create([
        'acta_id' => $acta->id,
        'firmante_persona_id' => $persona->id,
        'tipo_firma' => 'ENTREGA',
        'ruta_imagen_firma' => 'firmas/OSFENT0001_firma.png',
        'firmado_en' => now(),
    ]);

    return User::factory()->create(['persona_id' => $persona->id]);
}

test('/uploads sirve las evidencias y no llega a la carpeta privada', function () {
    $this->actingAs(User::factory()->create());

    $this->get('/uploads/evidencias/foto.png')->assertOk();

    $this->get('/uploads/../privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/tickets/1/captura.png')->assertNotFound();
});

test('/uploads exige sesión: sin login no se ven firmas ni evidencias', function () {
    $this->get('/uploads/evidencias/foto.png')->assertRedirect(route('login'));
});

test('la firma de un acta la ve quien puede abrir el acta, no cualquier usuario', function () {
    $beneficiario = actaFirmada();
    $ti = User::factory()->create();
    $ti->givePermissionTo('inventario.actas.ver-todas');
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($beneficiario)->get('/uploads/firmas/OSFENT0001_firma.png')->assertOk();
    $this->actingAs($ti)->get('/uploads/firmas/OSFENT0001_firma.png')->assertOk();
    $this->actingAs(User::factory()->create())->get('/uploads/firmas/OSFENT0001_firma.png')->assertForbidden();
});

test('la firma de un usuario de TI la ve su dueño o quien administra las firmas', function () {
    $dueno = User::factory()->create();
    FirmaUsuario::create(['user_id' => $dueno->id, 'ruta_imagen' => 'firmas_usuarios/luis_firma.png', 'nombre_mostrar' => 'Luis']);
    $admin = User::factory()->create();
    $admin->givePermissionTo(Permission::findOrCreate('inventario.firmas-usuarios.ver'));
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($dueno)->get('/uploads/firmas_usuarios/luis_firma.png')->assertOk();
    $this->actingAs($admin)->get('/uploads/firmas_usuarios/luis_firma.png')->assertOk();
    $this->actingAs(User::factory()->create())->get('/uploads/firmas_usuarios/luis_firma.png')->assertForbidden();
});

test('/uploads descarga en vez de mostrar lo que no es imagen ni PDF', function () {
    File::put("{$this->general}/publico/evidencias/pagina.html", '<script>alert(1)</script>');
    $this->actingAs(User::factory()->create());

    $respuesta = $this->get('/uploads/evidencias/pagina.html')->assertOk();

    expect($respuesta->headers->get('Content-Type'))->toBe('application/octet-stream')
        ->and($respuesta->headers->get('Content-Disposition'))->toStartWith('attachment')
        ->and($respuesta->headers->get('X-Content-Type-Options'))->toBe('nosniff');
});
