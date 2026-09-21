import { Link } from '@inertiajs/react';
import { Box, CheckCircle2, Database, FileCheck, LayoutGrid, Package, PenTool, Shield, ShieldCheck, ShoppingCart, Tag, User } from 'lucide-react';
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
        title: 'Inventario',
        items: [
            {
                title: 'Equipos',
                href: inventario.equipos.index(),
                icon: Box,
                permission: 'inventario.equipos.ver',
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
                        title: 'Sistemas Operativos',
                        href: inventario.sistemasOperativos.index(),
                        permission: 'inventario.sistemas-operativos.ver',
                    },
                    {
                        title: 'Antivirus',
                        href: inventario.antivirus.index(),
                        permission: 'inventario.antivirus.ver',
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
                title: 'Solicitudes Vacaciones',
                href: operaciones.vacaciones.index(),
                icon: CheckCircle2,
                permission: 'operaciones.vacaciones.ver',
            },
            {
                title: 'Compras',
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
