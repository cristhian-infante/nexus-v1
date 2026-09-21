import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { CardTitle, CardDescription } from "@/components/ui/card";

interface CardIconProps {
    icon: LucideIcon;
    title: string;
    description?: string;
    className?: string;
}

export function CardIcon({
    icon: Icon,
    title,
    description,
    className,
}: CardIconProps) {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            {/* Recuadro del ícono: altura fija, contenido centrado */}
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-4" />
            </div>

            {/* Bloque de texto */}
            <div className="flex flex-col justify-center leading-tight">
                <CardTitle className="text-base leading-tight">{title}</CardTitle>
                {description && (
                    <CardDescription className="text-xs leading-tight">
                        {description}
                    </CardDescription>
                )}
            </div>
        </div>
    );
}