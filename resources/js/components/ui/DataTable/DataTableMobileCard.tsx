// resources/js/components/ui/data-table/DataTableMobileCard.tsx
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface DataTableMobileCardProps<TData> {
    data: TData[];
    renderCard: (item: TData) => React.ReactNode;
    emptyMessage?: string;
    getRowId?: (item: TData) => string | number;
    expandable?: boolean;
    expandContent?: (item: TData) => React.ReactNode;
}

export function DataTableMobileCard<TData>({
    data,
    renderCard,
    emptyMessage = "No se encontraron registros",
    getRowId = (item: any) => item.id || item.uuid || JSON.stringify(item),
    expandable = false,
    expandContent,
}: DataTableMobileCardProps<TData>) {
    const [expandedItems, setExpandedItems] = useState<Set<string | number>>(new Set());

    const toggleExpand = (id: string | number) => {
        if (!expandable) return;
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(id)) {
            newExpanded.delete(id);
        } else {
            newExpanded.add(id);
        }
        setExpandedItems(newExpanded);
    };

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-10">
                <p className="text-muted-foreground text-sm">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {data.map((item) => {
                const rowId = getRowId(item);
                const isExpanded = expandedItems.has(rowId);

                return (
                    <Card
                        key={rowId}
                        className={cn(
                            "overflow-hidden transition-all duration-200",
                            isExpanded && "ring-1 ring-primary/20"
                        )}
                    >
                        <CardContent className="p-4">
                            {/* Contenido principal de la card */}
                            <div
                                className={cn(
                                    "cursor-pointer",
                                    expandable && "hover:bg-muted/30 -m-2 p-2 rounded-lg transition-colors"
                                )}
                                onClick={() => toggleExpand(rowId)}
                            >
                                {renderCard(item)}
                            </div>

                            {/* Botón expandir (si es expandible) */}
                            {expandable && expandContent && (
                                <div className="flex justify-center mt-3 pt-2 border-t">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => toggleExpand(rowId)}
                                        className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                                    >
                                        {isExpanded ? (
                                            <>
                                                <ChevronUp className="h-3.5 w-3.5 mr-1" />
                                                Ver menos
                                            </>
                                        ) : (
                                            <>
                                                <ChevronDown className="h-3.5 w-3.5 mr-1" />
                                                Ver más
                                            </>
                                        )}
                                    </Button>
                                </div>
                            )}

                            {/* Contenido expandido */}
                            {isExpanded && expandContent && (
                                <div className="mt-3 pt-3 border-t animate-in slide-in-from-top-2 duration-200">
                                    {expandContent(item)}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}