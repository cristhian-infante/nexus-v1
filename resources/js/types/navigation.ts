import type { InertiaLinkProps } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

export type BreadcrumbItem = {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
};

export type NavItem = {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
    permission: string;
};

// Item padre que despliega hijos (no tiene href propio)
export type NavCollapsibleItem = {
    title: string;
    icon?: LucideIcon | null;
    permission?: string;
    items: NavItem[];
};

export type NavGroup = {
    title: string;
    items: (NavItem | NavCollapsibleItem)[];
    permission?: string;
    icon?: LucideIcon | null;
    collapsible?: boolean;
};