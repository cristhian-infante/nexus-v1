// resources/js/components/ui/filters/FiltersCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter, RotateCcw } from "lucide-react";
import { ReactNode } from "react";
import { FilterConfig, FilterValues } from '@/types/filters';
import { FilterField } from './FilterField';
import { cn } from "@/lib/utils";

interface FiltersCardProps {
    title?: string;
    filters: FilterConfig[];
    values: FilterValues;
    onChange: (key: string, value: any) => void;
    onClear: () => void;
    activeCount: number;
    className?: string;
    children?: ReactNode;
    compact?: boolean;
    onFilterDependencyChange?: (key: string, value: any) => void;
}

export function FiltersCard({
    title = "Filtros",
    filters,
    values,
    onChange,
    onClear,
    activeCount,
    className,
    children,
    compact = false,
    onFilterDependencyChange,
}: FiltersCardProps) {
    const hasActiveFilters = activeCount > 0;

    const handleFilterChange = (key: string, value: any) => {
        onChange(key, value);
        if (onFilterDependencyChange) {
            onFilterDependencyChange(key, value);
        }
    };

    return (
        <Card className={cn("overflow-hidden", className)}>
            <CardHeader className={cn(
                "flex flex-row items-center justify-between border-b bg-muted/50",
                compact ? "py-2 px-3" : "py-3 px-4"
            )}>
                <CardTitle className={cn(
                    "flex items-center gap-2 font-medium",
                    compact ? "text-xs" : "text-sm"
                )}>
                    <Filter className={cn("text-muted-foreground", compact ? "h-3.5 w-3.5" : "h-4 w-4")} />
                    {title}
                    {hasActiveFilters && (
                        <span className="ml-1 bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">
                            {activeCount}
                        </span>
                    )}
                </CardTitle>
                <div className="flex items-center gap-2">
                    {hasActiveFilters && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={onClear}
                            className={cn(
                                "text-muted-foreground hover:text-foreground",
                                compact ? "h-6 px-2 text-xs" : "h-7 px-2 text-xs"
                            )}
                        >
                            <RotateCcw className={cn("mr-1", compact ? "h-3 w-3" : "h-3.5 w-3.5")} />
                            Limpiar
                        </Button>
                    )}
                    {children}
                </div>
            </CardHeader>
            <CardContent className={cn(
                compact ? "p-3" : "p-4"
            )}>
                <div className={cn(
                    "grid gap-3",
                    compact
                        ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
                        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                )}>
                    {filters.map((filter, index) => (
                        <FilterField
                            key={`${filter.key}-${index}`}  // 👈 KEY ÚNICA
                            config={filter}
                            value={values[filter.key]}
                            onChange={(val) => handleFilterChange(filter.key, val)}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}