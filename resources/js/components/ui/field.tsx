// components/ui/field.tsx

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface FieldProps {
    label: string;
    value?: React.ReactNode;
    icon?: LucideIcon;
    className?: string;
    valueClassName?: string;
    mono?: boolean;
    fullWidth?: boolean;
}

export function Field({
    label,
    value,
    icon: Icon,
    className,
    valueClassName,
    mono,
    fullWidth,
}: FieldProps) {
    const isEmpty =
        value === null ||
        value === undefined ||
        value === "" ||
        value === "—";

    return (
        <div className={cn("space-y-1.5", fullWidth && "col-span-full", className)}>
            <div className="flex items-center gap-1.5 text-muted-foreground">
                {Icon && <Icon className="size-3.5 shrink-0" />}
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                    {label}
                </span>
            </div>
            <p
                className={cn(
                    "text-sm font-medium leading-snug",
                    isEmpty && "text-muted-foreground/60",
                    mono && "tabular-nums",
                    valueClassName
                )}
            >
                {isEmpty ? "—" : value}
            </p>
        </div>
    );
}