import { Link } from '@inertiajs/react';
import {
    AppWindowMac,
    Box,
    CalendarDays,
    CheckCircle2,
    ClipboardCheck,
    Database,
    FileCheck,
    Headset,
    ClipboardList,
    ChartColumn,
    Settings2,
    LayoutGrid,
    Package,
    PenTool,
    Shield,
    ShieldCheck,
    ShoppingCart,
    Square,
    Tag,
    User,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavGroup } from '@/types';
import inventario from '@/routes/inventario';
import seguridad from '@/routes/seguridad';
import operaciones from '@/routes/operaciones';
import software from '@/routes/software';
import licencias from '@/routes/licencias';
import tickets from '@/routes/soporte/tickets';
import soporteCatalogos from '@/routes/soporte/catalogos';
import solicitudesRutas from '@/routes/soporte/solicitudes';
import reportesSoporte from '@/routes/soporte/reportes';

const mainNavGroup: NavGroup[] = [
    {
        title: 'Dashboard',
        items: [
            {
                title: 'Dashboard',
                href: dashboard(),
                icon: LayoutGrid,
                permission: '',
            },
        ],
    },
    {
        title: 'Mesa de ayuda',
        items: [
            {
                title: 'Tickets',
                href: tickets.index(),
                icon: Headset,
                permission: 'soporte.tickets.crear',
            },
            {
                title: 'Solicitudes',
                href: solicitudesRutas.index(),
                icon: ClipboardList,
                permission: 'soporte.solicitudes.crear',
            },
            {
                title: 'Reportes',
                href: reportesSoporte.index(),
                icon: ChartColumn,
                permission: 'soporte.reportes.ver',
            },
            {
                title: 'Catálogos de soporte',
                href: soporteCatalogos.index(),
                icon: Settings2,
                permission: 'soporte.catalogos.gestionar',
            },
        ],
    },
    {
        title: 'Inventario',
        items: [
            {
                title: 'Equipos',
                href: inventario.equipos.index(),
                icon: Box,
                permission: 'inventario.equipos.ver',
            },
            {
                title: 'Calidad de datos',
                href: inventario.calidadDatos(),
                icon: ClipboardCheck,
                permission: 'inventario.equipos.editar',
            },

            {
                title: 'Software',
                icon: Package,
                items: [
                    {
                        title: 'Sistemas Operativos',
                        href: software.index({ tipo: 'sistemas-operativos' }),
                        permission: 'inventario.sistemas-operativos.ver',
                    },
                    {
                        title: 'Aplicaciones',
                        href: software.index({ tipo: 'aplicaciones' }),
                        permission: 'inventario.aplicaciones.ver',
                    },
                    {
                        title: 'Licencias',
                        href: licencias.index(),
                        permission: 'inventario.licencias.ver',
                    },
                ],
            },
            {
                title: 'Actas',
                icon: FileCheck,
                items: [
                    {
                        title: 'Mis Actas',
                        href: inventario.actas.index(),
                        permission: 'inventario.actas.ver',
                    },
                    {
                        title: 'Todas las Actas',
                        href: inventario.actas.admin.index(),
                        permission: 'inventario.actas.ver-todas', // solo admin
                    },
                ],
            },
            {
                title: 'Registro Maestro',
                icon: Database,
                items: [
                    {
                        title: 'Fabricantes',
                        href: inventario.fabricantes.index(),
                        permission: 'inventario.fabricantes.ver',
                    },
                    {
                        title: 'Tipo Activo',
                        href: inventario.tipoActivos.index(),
                        permission: 'inventario.tipo-activos.ver',
                    },
                    {
                        title: 'Modelos',
                        href: inventario.modelos.index(),
                        permission: 'inventario.modelos.ver',
                    },
                    {
                        title: 'Firmas de usuarios',
                        href: inventario.firmasUsuarios.index(),
                        permission: 'inventario.firmas-usuarios.ver',
                    },
                ],
            },
        ],
    },
    {
        title: 'Operaciones',
        items: [
            {
                title: 'Asignaciones',
                href: inventario.asignaciones.index(),
                icon: CheckCircle2,
                permission: 'inventario.asignaciones.ver',
            },
            {
                title: 'Vacaciones',
                href: operaciones.vacaciones.index(),
                icon: CheckCircle2,
                permission: 'operaciones.vacaciones.ver',
            },
            {
                // Cada colaborador ve sus vacaciones y sube su formato (sin permiso)
                title: 'Mis vacaciones',
                href: operaciones.vacaciones.mias(),
                icon: CalendarDays,
                permission: '',
            },
            {
                title: 'Compra / Alquiler',
                href: operaciones.compras.index(),
                icon: ShoppingCart,
                permission: 'operaciones.compras.ver',
            },
        ],
    },
    {
        title: 'Seguridad',
        items: [
            {
                title: 'Usuarios',
                href: seguridad.usuarios.index(),
                icon: User,
                permission: 'seguridad.usuarios.ver',
            },
            {
                title: 'Roles y Permisos',
                href: seguridad.roles.index(),
                icon: ShieldCheck,
                permission: 'seguridad.roles.ver',
            },
        ],
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavGroup} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
