<?php

use App\Models\Area;
use App\Models\Persona;
use App\Models\User;
use App\Services\Rrhh\DatosPersonaRrhh;
use App\Services\Rrhh\DirectorioRrhh;
use Illuminate\Support\Facades\Http;
use Illuminate\Testing\TestResponse;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as SocialiteUser;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    config([
        'entra.login_habilitado' => true,
        'entra.cuentas_emergencia' => ['admin@osf.pe'],
        'entra.sincronizar_roles' => false,
        'entra.grupos_roles' => ['grupo-jefe-ti' => 'Jefe TI'],
        'entra.rol_por_defecto' => 'Empleado',
        'entra.tipos_cuenta_generica' => ['genérica', 'generica'],
        'entra.cuentas_excluidas' => [],
    ]);

    Role::create(['name' => 'Empleado', 'guard_name' => 'web']);
    Role::create(['name' => 'Jefe TI', 'guard_name' => 'web']);
    Role::create(['name' => 'Super Administrador', 'guard_name' => 'web']);
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

/**
 * Cuenta de Microsoft simulada con los campos que devuelve Graph (/me + fields de services.php).
 */
function cuentaMicrosoft(array $datos = []): SocialiteUser
{
    $raw = array_merge([
        'id' => 'oid-cristhian',
        'displayName' => 'Cristhian Infante (OSF-PAI)',
        'givenName' => 'Cristhian',
        'surname' => 'Infante Bure',
        'mail' => 'cristhian.infante@osf.pe',
        'userPrincipalName' => 'cristhian.infante@osf.pe',
        'faxNumber' => '70382140',
        'employeeType' => null,
        'accountEnabled' => true,
        'groups' => [],
        'roles' => [],
    ], $datos);

    return (new SocialiteUser)->setRaw($raw)->map([
        'id' => $raw['id'],
        'name' => $raw['displayName'],
        'email' => $raw['userPrincipalName'],
    ]);
}

function iniciarSesionConMicrosoft(array $datos = []): TestResponse
{
    Socialite::fake('microsoft', cuentaMicrosoft($datos));

    return test()->get(route('auth.microsoft.callback'));
}

test('el botón redirige a Microsoft solo si el login está habilitado', function () {
    Socialite::fake('microsoft');

    $this->get(route('auth.microsoft.redirect'))->assertRedirect('https://socialite.fake/microsoft/authorize');

    config(['entra.login_habilitado' => false]);
    $this->get(route('auth.microsoft.redirect'))->assertNotFound();
});

test('el primer ingreso crea el usuario verificado, sin contraseña y con rol Empleado', function () {
    iniciarSesionConMicrosoft()->assertRedirect(route('dashboard'));

    $user = User::sole();
    expect($user->email)->toBe('cristhian.infante@osf.pe')
        ->and($user->name)->toBe('Cristhian Infante Bure')
        ->and($user->entra_object_id)->toBe('oid-cristhian')
        ->and($user->password)->toBeNull()
        ->and($user->email_verified_at)->not->toBeNull()
        ->and($user->must_change_password)->toBeFalse()
        ->and($user->hasRole('Empleado'))->toBeTrue();
    $this->assertAuthenticatedAs($user);
});

test('un usuario existente se vincula por correo y conserva sus roles', function () {
    $user = User::factory()->create(['email' => 'Cristhian.Infante@osf.pe']);
    $user->assignRole('Jefe TI');

    iniciarSesionConMicrosoft()->assertRedirect(route('dashboard'));

    expect(User::count())->toBe(1)
        ->and($user->fresh()->entra_object_id)->toBe('oid-cristhian')
        ->and($user->fresh()->getRoleNames()->all())->toBe(['Jefe TI']);
});

test('al vincular un usuario del Excel se elimina su contraseña local y no se le pide cambiarla', function () {
    $user = User::factory()->create(['email' => 'cristhian.infante@osf.pe', 'must_change_password' => true]);

    iniciarSesionConMicrosoft()->assertRedirect(route('dashboard'));

    expect($user->fresh()->password)->toBeNull()
        ->and($user->fresh()->must_change_password)->toBeFalse();
    $this->get(route('dashboard'))->assertOk();
});

test('una cuenta de emergencia conserva su contraseña y no se le exige cambiarla si entra con Microsoft', function () {
    $admin = User::factory()->create(['email' => 'admin@osf.pe', 'must_change_password' => true]);
    $contrasena = $admin->password;

    iniciarSesionConMicrosoft(['id' => 'oid-admin', 'mail' => 'admin@osf.pe', 'userPrincipalName' => 'admin@osf.pe']);

    expect($admin->fresh()->password)->toBe($contrasena)
        ->and($admin->fresh()->must_change_password)->toBeTrue();
    $this->get(route('dashboard'))->assertOk();
});

test('los ingresos siguientes encuentran al usuario por Object ID aunque cambie el correo', function () {
    iniciarSesionConMicrosoft();
    auth()->logout();

    iniciarSesionConMicrosoft(['mail' => 'cristhian.infante@oceanocorp.com', 'userPrincipalName' => 'cristhian.infante@oceanocorp.com']);

    expect(User::count())->toBe(1);
    $this->assertAuthenticatedAs(User::sole());
});

test('vincula la persona existente por el DNI del campo fax', function () {
    $persona = Persona::create(['numero_documento' => '70382140', 'nombres' => 'Cristhian', 'apellidos' => 'Infante Bure']);

    iniciarSesionConMicrosoft();

    expect(User::sole()->persona_id)->toBe($persona->id);
});

test('no vincula una cuenta cuyo nombre no coincide con la persona del DNI', function () {
    Persona::create(['numero_documento' => '70382140', 'nombres' => 'Juan', 'apellidos' => 'Pérez López']);

    // Cuenta genérica sin marcar que tiene en el fax el DNI de su responsable
    iniciarSesionConMicrosoft(['id' => 'oid-garita', 'displayName' => 'Garita Paita (OSF-PAI)', 'givenName' => 'Garita', 'surname' => 'Paita', 'mail' => 'garita.paita@osf.pe']);

    expect(User::sole()->persona_id)->toBeNull();
});

test('las cuentas genéricas entran pero nunca se vinculan a una persona', function () {
    Persona::create(['numero_documento' => '70382140', 'nombres' => 'Cristhian', 'apellidos' => 'Infante Bure']);

    iniciarSesionConMicrosoft(['employeeType' => 'Genérica'])->assertRedirect(route('dashboard'));

    expect(User::sole()->persona_id)->toBeNull();
});

test('sin DNI válido en el fax el usuario entra sin persona', function () {
    iniciarSesionConMicrosoft(['faxNumber' => 'no-tiene'])->assertRedirect(route('dashboard'));

    expect(User::sole()->persona_id)->toBeNull();
});

test('si la persona no existe en Nexus se crea con los datos de RR.HH.', function () {
    app()->bind(DirectorioRrhh::class, fn () => new class implements DirectorioRrhh
    {
        public function buscarPorDocumento(string $numeroDocumento): ?DatosPersonaRrhh
        {
            return new DatosPersonaRrhh($numeroDocumento, 'Cristhian', 'Infante Bure', 'DNI', null, departamento: 'Infraestructura TI');
        }
    });

    iniciarSesionConMicrosoft();

    $persona = User::sole()->persona;
    expect($persona)->not->toBeNull()
        ->and($persona->numero_documento)->toBe('70382140')
        ->and($persona->nombres)->toBe('Cristhian')
        ->and($persona->correo)->toBe('cristhian.infante@osf.pe')
        ->and($persona->departamento)->toBe('Infraestructura TI');
});

test('rechaza cuentas deshabilitadas, inactivas en Nexus o vinculadas a otra cuenta de Microsoft', function (array $cuenta, ?array $usuarioExistente, string $mensaje) {
    if ($usuarioExistente) {
        User::factory()->create(['email' => 'cristhian.infante@osf.pe', ...$usuarioExistente]);
    }

    iniciarSesionConMicrosoft($cuenta)
        ->assertRedirect(route('login'))
        ->assertSessionHas('status', $mensaje);

    $this->assertGuest();
})->with([
    'deshabilitada en Microsoft' => [['accountEnabled' => false], null, 'Tu cuenta de Microsoft está deshabilitada. Contacta a TI.'],
    'inactiva en Nexus' => [[], ['estado' => false], 'Tu cuenta está inactiva. Contacta al administrador.'],
    'otra cuenta de Microsoft' => [[], ['entra_object_id' => 'oid-otra'], 'Tu correo ya está vinculado a otra cuenta de Microsoft. Contacta a TI.'],
]);

test('si el usuario cancela en Microsoft vuelve al login con un aviso', function () {
    $this->get(route('auth.microsoft.callback', ['error' => 'access_denied']))
        ->assertRedirect(route('login'))
        ->assertSessionHas('status', 'No se completó el inicio de sesión con Microsoft.');
});

test('con la sincronización de roles activa, los grupos de Entra reemplazan los roles', function () {
    config(['entra.sincronizar_roles' => true]);
    $user = User::factory()->create(['email' => 'cristhian.infante@osf.pe']);
    $user->assignRole('Empleado');

    iniciarSesionConMicrosoft(['groups' => ['grupo-jefe-ti', 'grupo-sin-mapear']]);
    expect($user->fresh()->getRoleNames()->all())->toBe(['Jefe TI']);

    auth()->logout();
    iniciarSesionConMicrosoft(['groups' => []]);
    expect($user->fresh()->getRoleNames()->all())->toBe(['Empleado']);
});

test('los roles de aplicación de Entra (claim roles) se traducen a roles de Nexus', function () {
    config([
        'entra.sincronizar_roles' => true,
        'entra.grupos_roles' => ['Nexus.JefeTI' => 'Jefe TI', 'Nexus.Desarrollador' => 'Desarrollador'],
    ]);

    iniciarSesionConMicrosoft(['roles' => ['Nexus.JefeTI']]);
    expect(User::sole()->getRoleNames()->all())->toBe(['Jefe TI']);

    // Un rol de Entra cuyo rol de Nexus aún no existe no rompe el login: queda como Empleado
    auth()->logout();
    iniciarSesionConMicrosoft(['roles' => ['Nexus.Desarrollador']])->assertRedirect(route('dashboard'));
    expect(User::sole()->getRoleNames()->all())->toBe(['Empleado']);
});

test('los roles de las cuentas de emergencia nunca se modifican', function () {
    config(['entra.sincronizar_roles' => true]);
    $admin = User::factory()->create(['email' => 'admin@osf.pe']);
    $admin->assignRole('Super Administrador');

    iniciarSesionConMicrosoft(['id' => 'oid-admin', 'mail' => 'admin@osf.pe', 'userPrincipalName' => 'admin@osf.pe', 'groups' => []]);

    expect($admin->fresh()->getRoleNames()->all())->toBe(['Super Administrador']);
});

test('con Microsoft habilitado solo las cuentas de emergencia usan contraseña', function () {
    User::factory()->create(['email' => 'cristhian.infante@osf.pe']);
    $admin = User::factory()->create(['email' => 'admin@osf.pe']);

    $this->post(route('login.store'), ['email' => 'cristhian.infante@osf.pe', 'password' => 'password'])
        ->assertSessionHasErrors(['email' => 'Inicia sesión con tu cuenta de Microsoft.']);
    $this->assertGuest();

    $this->post(route('login.store'), ['email' => 'ADMIN@osf.pe', 'password' => 'password']);
    $this->assertAuthenticatedAs($admin);
});

test('la pantalla de login oculta el formulario de contraseña salvo en /login?local=1', function () {
    $this->get(route('login'))->assertInertia(fn ($page) => $page
        ->component('auth/login')
        ->where('microsoftHabilitado', true)
        ->where('mostrarLoginLocal', false));

    $this->get(route('login', ['local' => 1]))->assertInertia(fn ($page) => $page->where('mostrarLoginLocal', true));

    config(['entra.login_habilitado' => false]);
    $this->get(route('login'))->assertInertia(fn ($page) => $page
        ->where('microsoftHabilitado', false)
        ->where('mostrarLoginLocal', true));
});

test('guarda el departamento del AD y crea su área con el mismo nombre si no existe', function () {
    Area::create(['nombre' => 'Contabilidad']);

    iniciarSesionConMicrosoft(['department' => 'CONTABILIDAD']);

    expect(User::sole()->area_ad)->toBe('CONTABILIDAD')
        ->and(Area::count())->toBe(1);

    auth()->logout();
    iniciarSesionConMicrosoft(['department' => 'Gestión Humana']);

    $nueva = Area::where('nombre', 'Gestión Humana')->sole();
    expect($nueva->jefe_id)->toBeNull()
        ->and($nueva->gerente_id)->toBeNull();
});

test('lee el jefe inmediato del AD al iniciar sesión, sin bloquear el ingreso si no hay', function () {
    // Primer ingreso: con jefe. Segundo: sin jefe en el AD (Graph responde 404)
    Http::fake(['graph.microsoft.com/v1.0/me/manager*' => Http::sequence()
        ->push(['displayName' => 'Luis Velásquez (OSF-PAI)', 'mail' => 'Luis.Velasquez@osf.pe'])
        ->push(['error' => ['code' => 'Request_ResourceNotFound']], 404)]);

    Socialite::fake('microsoft', cuentaMicrosoft()->setToken('token-de-prueba'));
    $this->get(route('auth.microsoft.callback'))->assertRedirect(route('dashboard'));

    expect(User::sole()->jefe_ad_nombre)->toBe('Luis Velásquez')
        ->and(User::sole()->jefe_ad_correo)->toBe('luis.velasquez@osf.pe');
    Http::assertSent(fn ($r) => $r->hasHeader('Authorization', 'Bearer token-de-prueba'));

    // Sin jefe en el AD (Graph responde 404): queda vacío y entra igual
    auth()->logout();
    Socialite::fake('microsoft', cuentaMicrosoft()->setToken('token-de-prueba'));
    $this->get(route('auth.microsoft.callback'))->assertRedirect(route('dashboard'));

    expect(User::sole()->jefe_ad_nombre)->toBeNull();
});
