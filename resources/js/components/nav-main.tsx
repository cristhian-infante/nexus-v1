import { Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavCollapsibleItem, NavGroup, NavItem } from '@/types';

const isCollapsible = (item: NavItem | NavCollapsibleItem): item is NavCollapsibleItem =>
    'items' in item;

export function NavMain({ items = [] }: { items: NavGroup[] }) {
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { permissions } = usePage().props as unknown as { permissions: string[] };

    const hasPermission = (permission?: string) =>
        !permission || permission === '' || permissions.includes(permission);

    const filterItem = (item: NavItem | NavCollapsibleItem): NavItem | NavCollapsibleItem | null => {
        if (!hasPermission(item.permission)) return null;

        if (isCollapsible(item)) {
            const children = item.items.filter((child) => hasPermission(child.permission));
            // si no queda ningún hijo visible, se oculta el padre
            return children.length > 0 ? { ...item, items: children } : null;
        }

        return item;
    };

    const visibleGroups = items
        .map((group) => ({
            ...group,
            items: group.items
                .map(filterItem)
                .filter((item): item is NavItem | NavCollapsibleItem => item !== null),
        }))
        .filter((group) => group.items.length > 0);

    return (
        <>
            {visibleGroups.map((group) => (
                <SidebarGroup key={group.title} className="px-2 py-0">
                    <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {group.title}
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {group.items.map((item) =>
                            isCollapsible(item) ? (
                                <Collapsible
                                    key={item.title}
                                    asChild
                                    // abierto por defecto si alguna ruta hija está activa
                                    defaultOpen={item.items.some((child) =>
                                        isCurrentOrParentUrl(child.href),
                                    )}
                                    className="group/collapsible"
                                >
                                    <SidebarMenuItem>
                                        <CollapsibleTrigger asChild>
                                            <SidebarMenuButton tooltip={{ children: item.title }}>
                                                {item.icon && <item.icon />}
                                                <span>{item.title}</span>
                                                <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                            </SidebarMenuButton>
                                        </CollapsibleTrigger>
                                        <CollapsibleContent>
                                            <SidebarMenuSub>
                                                {item.items.map((child) => (
                                                    <SidebarMenuSubItem key={child.title}>
                                                        <SidebarMenuSubButton
                                                            asChild
                                                            isActive={isCurrentOrParentUrl(child.href)}
                                                        >
                                                            <Link href={child.href} prefetch>
                                                                <span>{child.title}</span>
                                                            </Link>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                ))}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    </SidebarMenuItem>
                                </Collapsible>
                            ) : (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={isCurrentOrParentUrl(item.href)}
                                        tooltip={{ children: item.title }}
                                    >
                                        <Link href={item.href} prefetch>
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ),
                        )}
                    </SidebarMenu>
                </SidebarGroup>
            ))}
        </>
    );
}