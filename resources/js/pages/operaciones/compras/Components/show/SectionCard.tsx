// pages/operaciones/compras/Components/show/SectionCard.tsx

import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { cn } from "@/lib/utils";

interface SectionCardProps {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
    contentClassName?: string;
}

/** Card con cabecera compacta y padding consistente para toda la vista */
export function SectionCard({
    icon,
    title,
    description,
    action,
    children,
    className,
    contentClassName,
}: SectionCardProps) {
    return (
        <Card className={cn("gap-0 overflow-hidden py-0", className)}>
            <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
                <CardIcon icon={icon} title={title} description={description} />
                {action}
            </div>
            <div className={cn("flex-1 p-5", contentClassName)}>{children}</div>
        </Card>
    );
}

interface InfoRowProps {
    icon: LucideIcon;
    label: string;
    value?: ReactNode;
    numeric?: boolean;
}

/** Fila etiqueta / valor alineada a los extremos */
export function InfoRow({ icon: Icon, label, value, numeric }: InfoRowProps) {
    const vacio = value === null || value === undefined || value === "";
    return (
        <div className="flex items-center justify-between gap-4 text-sm">
            <dt className="inline-flex shrink-0 items-center gap-2 text-muted-foreground">
                <Icon className="size-3.5" />
                {label}
            </dt>
            <dd className={cn("min-w-0 truncate text-right font-medium", numeric && "tabular-nums")}>
                {vacio ? <span className="font-normal text-muted-foreground">—</span> : value}
            </dd>
        </div>
    );
}