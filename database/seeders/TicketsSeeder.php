<?php

namespace Database\Seeders;

use App\Enums\GrupoTicket;
use App\Enums\PreguntaCategoria;
use App\Models\ModuloSiga;
use App\Models\Sede;
use App\Models\TicketCategoria;
use App\Models\TicketSla;
use App\Models\Zona;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * Mesa de ayuda: permisos, rol Desarrollador y catálogos iniciales.
 *
 * Es ADITIVO e idempotente: solo agrega (givePermissionTo, firstOrCreate), nunca quita permisos
 * ni pisa lo editado a mano. Por eso, a diferencia de RolesSeeder, se puede correr en producción:
 *   php artisan db:seed --class=TicketsSeeder --force
 */
class TicketsSeeder extends Seeder
{
    public const PERMISOS = [
        'soporte.tickets.crear',          // reportar y seguir los propios tickets
        'soporte.tickets.ver-todos',      // bandeja de TI: abrir cualquier ticket y ver notas internas
        'soporte.tickets.atender',        // ser asignado, tomar tickets y gestionar los propios
        'soporte.tickets.repartir',       // asignar, gestionar cualquiera y cerrar a mano
        'soporte.catalogos.gestionar',    // categorías, módulos SIGA y aplicaciones internas
        'soporte.solicitudes.crear',      // pedir accesos y equipos y seguir las propias
        'soporte.solicitudes.ver-todas',  // bandeja de TI de solicitudes
        'soporte.solicitudes.atender',    // tomar, atender y completar solicitudes aprobadas
        'soporte.solicitudes.configurar', // áreas y sus aprobadores (jefe y gerente)
        'soporte.reportes.ver',           // reportes de la mesa de ayuda y exportación a Excel
    ];

    /** Lo que recibe todo el personal de TI que atiende. */
    private const TECNICO = [
        'soporte.tickets.crear', 'soporte.tickets.ver-todos', 'soporte.tickets.atender',
        'soporte.solicitudes.crear', 'soporte.solicitudes.ver-todas', 'soporte.solicitudes.atender',
    ];

    /** Rol => permisos de la mesa de ayuda que recibe. */
    private const PERMISOS_POR_ROL = [
        'Super Administrador' => self::PERMISOS,
        'Administrador' => self::PERMISOS,
        'Gerente TI' => [
            'soporte.tickets.crear', 'soporte.tickets.ver-todos', 'soporte.tickets.repartir', 'soporte.catalogos.gestionar',
            'soporte.solicitudes.crear', 'soporte.solicitudes.ver-todas', 'soporte.solicitudes.configurar',
            'soporte.reportes.ver',
        ],
        'Jefe TI' => self::PERMISOS,
        'Coordinador Infraestructura' => self::PERMISOS,
        'Coordinador Desarrollo' => self::PERMISOS,
        'Analista Infraestructura' => self::TECNICO,
        'Asistente Infraestructura' => self::TECNICO,
        'Desarrollador' => self::TECNICO,
        'Empleado' => ['soporte.tickets.crear', 'soporte.solicitudes.crear'],
    ];

    /** Permisos base del rol Desarrollador (se crea aquí; los de settings existen desde PermisosSeeder). */
    private const PERMISOS_BASE_DESARROLLADOR = [
        'settings.profile.editar',
        'settings.password.editar',
        'settings.twofactor.gestionar',
        'organizacion.personas.ver',
        'operaciones.vacaciones.colaborador',
    ];

    /** [nombre, grupo, pregunta, ícono de lucide, orden, descripción] */
    private const CATEGORIAS = [
        ['Hardware', GrupoTicket::Soporte, null, 'laptop', 1, 'Equipos de cómputo, laptops, celulares, impresoras, etc.'],
        ['Red', GrupoTicket::Soporte, null, 'wifi', 2, 'Internet, WiFi, VPN y conectividad en general.'],
        ['Software', GrupoTicket::Soporte, null, 'app-window', 3, 'Outlook, Office y programas de terceros.'],
        ['Otros', GrupoTicket::Soporte, null, 'ellipsis', 99, 'Líneas móviles, contraseñas, bloqueos y lo que no encaje en las anteriores.'],
        ['SIGA', GrupoTicket::Apps, PreguntaCategoria::ModuloSiga, 'database', 1, 'Problemas con el ERP SIGA: módulos, accesos, reportes y actualizaciones.'],
        ['Aplicaciones Web y Móviles', GrupoTicket::Apps, PreguntaCategoria::Aplicacion, 'smartphone', 2, 'Fallas en las aplicaciones internas, en su versión web o móvil.'],
    ];

    private const MODULOS_SIGA = [
        'Almacén & Inventarios',
        'Cobranzas & Créditos',
        'Comercial & Operaciones',
        'Contabilidad & Finanzas',
        'Costos & Presupuestos',
        'Facturación & Ventas',
        'Muelles & Captación',
        'Planillas & Remuneraciones',
        'Proveedores & Compras',
        'Logística & Abastecimiento',
        'Tesorería & Pagos',
    ];

    /** Tiempos iniciales por prioridad, los del helpdesk: [prioridad, horas respuesta, horas resolución] */
    private const SLAS = [
        ['critica', 1, 4],
        ['alta', 4, 8],
        ['media', 8, 24],
        ['baja', 24, 72],
    ];

    /** Zonas de cobertura y sus sedes (mapeo del helpdesk). Las sedes que falten se asignan desde Nexus. */
    private const ZONAS_SEDES = [
        'Norte' => ['Planta ABC', 'Oficina Piura (Colinas)', 'Oficina Piura (PLX)', 'Planta Cetus', 'Muelle Cólan', 'Planta Altair', 'Planta Frinor', 'Tienda Piura'],
        'Centro' => ['Oficina Surco', 'Planta PDP', 'Muelle PDP', 'Oficina Callao', 'Planta Diamante', 'Otros'],
        'Sur' => ['Planta Matarani'],
    ];

    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (self::PERMISOS as $permiso) {
            Permission::firstOrCreate(['name' => $permiso, 'guard_name' => 'web']);
        }

        $desarrollador = Role::firstOrCreate(['name' => 'Desarrollador', 'guard_name' => 'web']);
        $desarrollador->givePermissionTo(Permission::whereIn('name', self::PERMISOS_BASE_DESARROLLADOR)->get());

        foreach (self::PERMISOS_POR_ROL as $nombreRol => $permisos) {
            Role::where('name', $nombreRol)->where('guard_name', 'web')->first()?->givePermissionTo($permisos);
        }

        foreach (self::CATEGORIAS as [$nombre, $grupo, $pregunta, $icono, $orden, $descripcion]) {
            TicketCategoria::firstOrCreate(['nombre' => $nombre], [
                'grupo' => $grupo,
                'pregunta' => $pregunta,
                'icono' => $icono,
                'orden' => $orden,
                'descripcion' => $descripcion,
            ]);
        }

        foreach (self::MODULOS_SIGA as $modulo) {
            ModuloSiga::firstOrCreate(['nombre' => $modulo]);
        }

        foreach (self::SLAS as [$prioridad, $horasRespuesta, $horasResolucion]) {
            TicketSla::firstOrCreate(['prioridad' => $prioridad], [
                'horas_respuesta' => $horasRespuesta,
                'horas_resolucion' => $horasResolucion,
            ]);
        }

        foreach (self::ZONAS_SEDES as $nombreZona => $sedes) {
            $zona = Zona::firstOrCreate(['nombre' => $nombreZona]);
            // Solo las sedes sin zona: no se pisa lo que TI ya haya decidido
            Sede::whereIn('nombre', $sedes)->whereNull('zona_id')->update(['zona_id' => $zona->id]);
        }

        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $this->command?->info('✅ Mesa de ayuda: permisos, rol Desarrollador y catálogos listos.');
    }
}
