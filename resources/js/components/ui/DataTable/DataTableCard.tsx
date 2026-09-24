// DataTableCard.tsx - VERSIÓN CORREGIDA
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface DataTableCardProps<TData> {
    data: TData[];
    columns: any[];
    renderCard: (item: TData) => React.ReactNode;
    emptyMessage?: string;
    getRowId?: (item: TData) => string | number; // Nueva prop para obtener ID único
}

export function DataTableCard<TData>({
    data,
    columns,
    renderCard,
    emptyMessage = "No se encontraron registros",
    getRowId = (item: any) => item.id || item.uuid || JSON.stringify(item), // Fallback
}: DataTableCardProps<TData>) {
    // Usar ID en lugar de índice
    const [expandedItems, setExpandedItems] = useState<Set<string | number>>(new Set());

    const toggleExpand = (id: string | number) => {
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
                return (
                    <Card key={rowId} className="overflow-hidden">
                        <CardHeader className="p-4 pb-0">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    {renderCard(item)}
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleExpand(rowId)}
                                    className="h-8 w-8 p-0"
                                >
                                    {expandedItems.has(rowId) ? (
                                        <ChevronUp className="h-4 w-4" />
                                    ) : (
                                        <ChevronDown className="h-4 w-4" />
                                    )}
                                </Button>
                            </div>
                        </CardHeader>
                        {expandedItems.has(rowId) && (
                            <CardContent className="p-4 pt-2">
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    {columns.map((column) => {
                                        const value = column.accessorKey
                                            ? getNestedValue(item, column.accessorKey)
                                            : null;

                                        if (column.id === "actions") return null;

                                        return (
                                            <div key={column.id || column.accessorKey} className="col-span-2 flex justify-between border-b py-1">
                                                <span className="text-muted-foreground">
                                                    {typeof column.header === 'string'
                                                        ? column.header
                                                        : column.id || column.accessorKey}
                                                </span>
                                                <span className="font-medium">
                                                    {formatValue(value)}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        )}
                    </Card>
                );
            })}
        </div>
    );
}

// Helper para obtener valores anidados
function getNestedValue(obj: any, path: string) {
    return path.split('.').reduce((current, key) => {
        return current?.[key];
    }, obj);
}

// Helper para formatear valores
function formatValue(value: any) {
    if (value === null || value === undefined) return '-';
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    if (value instanceof Date) return value.toLocaleDateString('es-PE');
    return String(value);
}