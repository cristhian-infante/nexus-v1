<?php

use App\Models\Empresa;
use App\Models\User;
use App\Services\Seguridad\SincronizadorUsuariosEntra;
use Illuminate\Support\Facades\Http;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

beforeEach(function () {
    config([
        'services.microsoft.client_id' => 'app',
        'services.microsoft.client_secret' => 'secreto',
        'services.microsoft.tenant' => 'tenant',
        'services.microsoft_graph.url' => 'https://graph.test',
        'services.microsoft_graph.token_url' => 'https://login.test',
        'services.rrhh.url' => 'https://rrhh.test/api',
        'services.rrhh.token' => 'token-rrhh',
        'entra.sincronizar_roles' => false,
    ]);

    Role::findOrCreate('Empleado');
    Empresa::create(['razon_social' => 'OCEANO SEAFOOD S.A.', 'ruc' => '20600581768', 'abreviatura' => 'OSF']);
});

/** Cuenta de Graph con los campos que pide Nexus */
function cuentaGraph(string $id, string $nombres, string $apellidos, array $extra = []): array
{
    $correo = strtolower(explode(' ', $nombres)[0].'.'.explode(' ', $apellidos)[0]).'@osf.pe';

    return [
        'id' => $id,
        'displayName' => "{$nombres} {$apellidos} (OSF-SUR)",
        'givenName' => $nombres,
        'surname' => $apellidos,
        'mail' => $correo,
        'userPrincipalName' => $correo,
        'department' => 'Tecnología de la Información',
        'faxNumber' => null,
        'employeeType' => 'Empleado',
        'accountEnabled' => true,
        'userType' => 'Member',
        ...$extra,
    ];
}

/**
 * Graph en dos páginas (para probar @odata.nextLink) y RR.HH. con las personas indicadas.
 *
 * @param  list<array<string, mixed>>  $cuentas
 * @param  array<string, array<string, mixed>>  $rrhh  dni => datos
 * @param  array<string, list<array<string, string>>>  $grupos  object id => grupos
 */
function fingirApis(array $cuentas, array $rrhh = [], array $grupos = []): void
{
    $mitad = (int) ceil(count($cuentas) / 2);

    Http::fake([
        'login.test/tenant/oauth2/v2.0/token' => Http::response(['access_token' => 'token-graph', 'expires_in' => 3599]),
        'graph.test/v1.0/users/*/memberOf*' => function ($pedido) use ($grupos) {
            preg_match('#/users/([^/]+)/memberOf#', $pedido->url(), $m);

            return Http::response(['value' => $grupos[$m[1]] ?? []]);
        },
        'graph.test/v1.0/users*' => fn ($pedido) => str_contains($pedido->url(), 'pagina=2')
            ? Http::response(['value' => array_slice($cuentas, $mitad)])
            : Http::response([
                'value' => array_slice($cuentas, 0, $mitad),
                '@odata.nextLink' => 'https://graph.test/v1.0/users?pagina=2',
            ]),
        'rrhh.test/api/personas/*' => function ($pedido) use ($rrhh) {
            $dni = basename((string) parse_url($pedido->url(), PHP_URL_PATH));

            return isset($rrhh[$dni]) ? Http::response(['data' => $rrhh[$dni]]) : Http::response(['message' => 'No existe'], 404);
        },
    ]);
}

function sincronizar(bool $simular = false, bool $forzar = false): array
{
    return app(SincronizadorUsuariosEntra::class)->sincronizar($simular, $forzar);
}

test('crea los usuarios nuevos con su persona de RR.HH., su jefe y el rol por defecto', function () {
    fingirApis([
        cuentaGraph('id-ana', 'Ana', 'Paz Rojas', [
            'faxNumber' => '44556677',
            'manager' => ['displayName' => 'Jefa TI (OSF-SUR)', 'mail' => 'jefa.ti@osf.pe'],
        ]),
        cuentaGraph('id-luis', 'Luis', 'Soto Vera'),
    ], [
        '44556677' => [
            'numero_documento' => '44556677', 'tipo_documento' => 'DNI', 'nombres' => 'ANA', 'apellidos' => 'PAZ ROJAS',
            'correo' => 'ana.paz@osf.pe', 'empresa' => ['abreviatura' => 'OSF'], 'sede' => null,
            'cargo' => 'Analista de Infraestructura', 'area' => 'TI', 'activo' => true,
        ],
    ]);

    $resultado = sincronizar();

    expect($resultado['totales']['creados'])->toBe(2);

    $ana = User::where('entra_object_id', 'id-ana')->firstOrFail();
    expect($ana->name)->toBe('Ana Paz Rojas')
        ->and($ana->email)->toBe('ana.paz@osf.pe')
        ->and($ana->password)->toBeNull()
        ->and($ana->jefe_ad_nombre)->toBe('Jefa TI')
        ->and($ana->entra_ultimo_login_at)->toBeNull()
        ->and($ana->hasRole('Empleado'))->toBeTrue()
        ->and($ana->persona->numero_documento)->toBe('44556677')
        ->and($ana->persona->empresa->abreviatura)->toBe('OSF')
        ->and($ana->persona->cargo->nombre)->toBe('Analista de Infraestructura');

    expect(User::where('entra_object_id', 'id-luis')->first()->persona_id)->toBeNull();
});

test('la simulación muestra los cambios pero no guarda nada', function () {
    fingirApis([cuentaGraph('id-ana', 'Ana', 'Paz Rojas')]);

    $resultado = sincronizar(simular: true);

    expect($resultado['simulado'])->toBeTrue()
        ->and($resultado['cambios'][0])->toMatchArray(['accion' => 'creado', 'correo' => 'ana.paz@osf.pe'])
        ->and(User::count())->toBe(0);
});

test('actualiza nombre y área de los que ya existen, y no repite los que no cambiaron', function () {
    $ana = User::factory()->create(['email' => 'ana.paz@osf.pe', 'name' => 'Ana Paz (OSF-SUR)', 'area_ad' => 'Sistemas']);
    $ana->assignRole('Empleado');
    fingirApis([cuentaGraph('id-ana', 'Ana', 'Paz Rojas')]);

    expect(sincronizar()['cambios'][0])->toMatchArray(['accion' => 'actualizado']);

    $ana->refresh();
    expect($ana->entra_object_id)->toBe('id-ana')
        ->and($ana->name)->toBe('Ana Paz Rojas')
        ->and($ana->area_ad)->toBe('Tecnología de la Información');

    expect(sincronizar()['totales'])->toMatchArray(['actualizados' => 0, 'sin_cambios' => 1]);
});

test('desactiva a quien Microsoft deshabilitó y a quien ya no está; omite invitados', function () {
    User::factory()->count(8)->sequence(fn ($s) => ['entra_object_id' => "id-{$s->index}", 'email' => "u{$s->index}@osf.pe"])->create();
    $deshabilitado = User::factory()->create(['entra_object_id' => 'id-cesado', 'email' => 'cesado@osf.pe']);
    $ausente = User::factory()->create(['entra_object_id' => 'id-ausente', 'email' => 'ausente@osf.pe']);

    fingirApis([
        ...collect(range(0, 7))->map(fn ($i) => cuentaGraph("id-{$i}", 'Usuario', "Numero{$i}", ['mail' => "u{$i}@osf.pe"]))->all(),
        cuentaGraph('id-cesado', 'Eduardo', 'Lara', ['mail' => 'cesado@osf.pe', 'accountEnabled' => false]),
        cuentaGraph('id-invitado', 'Proveedor', 'Externo', ['userType' => 'Guest', 'mail' => null]),
    ]);

    $resultado = sincronizar();

    expect($deshabilitado->refresh()->estado)->toBeFalse()
        ->and($ausente->refresh()->estado)->toBeFalse()
        ->and($resultado['totales'])->toMatchArray(['desactivados' => 2, 'omitidos' => 1])
        ->and(User::where('entra_object_id', 'id-invitado')->exists())->toBeFalse();
});

test('se detiene si fuera a desactivar a demasiados usuarios, salvo que se fuerce', function () {
    $usuarios = User::factory()->count(5)->sequence(fn ($s) => ['entra_object_id' => "id-{$s->index}"])->create();
    fingirApis([cuentaGraph('id-0', 'Usuario', 'Cero', ['mail' => $usuarios[0]->email])]);

    expect(fn () => sincronizar())->toThrow(RuntimeException::class, 'Se desactivarían 4 de 5');
    expect($usuarios[1]->refresh()->estado)->toBeTrue();

    sincronizar(forzar: true);
    expect($usuarios[1]->refresh()->estado)->toBeFalse();
});

test('respeta a los usuarios desactivados a mano en Nexus', function () {
    $inactivo = User::factory()->create(['entra_object_id' => 'id-ana', 'email' => 'ana.paz@osf.pe', 'estado' => false]);
    fingirApis([cuentaGraph('id-ana', 'Ana', 'Paz Rojas')]);

    expect(sincronizar()['cambios'][0])->toMatchArray(['accion' => 'omitido', 'detalle' => 'Desactivado en Nexus'])
        ->and($inactivo->refresh()->estado)->toBeFalse();
});

test('con la sincronización de roles, los grupos de Microsoft definen el rol', function () {
    config([
        'entra.sincronizar_roles' => true,
        'entra.grupos_roles' => ['Nexus - Jefe TI' => 'Jefe TI'],
    ]);
    Role::findOrCreate('Jefe TI');
    fingirApis(
        [cuentaGraph('id-jefa', 'Monica', 'Quispe'), cuentaGraph('id-otro', 'Pedro', 'Ruiz')],
        grupos: ['id-jefa' => [['@odata.type' => '#microsoft.graph.group', 'id' => 'g-1', 'displayName' => 'Nexus - Jefe TI']]],
    );

    sincronizar();

    expect(User::where('entra_object_id', 'id-jefa')->first()->getRoleNames()->all())->toBe(['Jefe TI'])
        ->and(User::where('entra_object_id', 'id-otro')->first()->getRoleNames()->all())->toBe(['Empleado']);
});

test('el botón de Usuarios simula y aplica solo con permiso de crear usuarios', function () {
    fingirApis([cuentaGraph('id-ana', 'Ana', 'Paz Rojas')]);
    $admin = User::factory()->create();
    $admin->givePermissionTo(Permission::findOrCreate('seguridad.usuarios.crear'));
    app(PermissionRegistrar::class)->forgetCachedPermissions();

    $this->actingAs($admin)
        ->postJson(route('seguridad.usuarios.sincronizar-entra'), ['simular' => true])
        ->assertOk()
        ->assertJsonPath('simulado', true)
        ->assertJsonPath('totales.creados', 1);
    expect(User::where('entra_object_id', 'id-ana')->exists())->toBeFalse();

    $this->actingAs($admin)->postJson(route('seguridad.usuarios.sincronizar-entra'), ['simular' => false])->assertOk();
    expect(User::where('entra_object_id', 'id-ana')->exists())->toBeTrue();

    $this->actingAs(User::factory()->create())
        ->postJson(route('seguridad.usuarios.sincronizar-entra'), ['simular' => true])
        ->assertForbidden();
});
