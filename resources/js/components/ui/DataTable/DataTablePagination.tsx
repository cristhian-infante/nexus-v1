// DataTablePagination.tsx - CORREGIDO DEFINITIVO
import { Button } from "@/components/ui/button";

interface Props {
    table: any;
    manualPagination?: boolean;
    pageIndex?: number;
    pageCount?: number;
    onPageChange?: (page: number) => void;
}

export default function DataTablePagination({
    table,
    manualPagination = false,
    pageIndex = 0,
    pageCount = 1,
    onPageChange,
}: Props) {
    if (manualPagination) {
        return (
            <div className="flex items-center justify-between py-4">
                <div className="text-muted-foreground text-sm">
                    Página {pageIndex + 1} de {pageCount}
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            // pageIndex es 0-based, convertir a 1-based
                            const page = pageIndex; // 0 -> página 1 (Laravel)
                            onPageChange?.(page);
                        }}
                        disabled={pageIndex <= 0}
                    >
                        Anterior
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            // pageIndex es 0-based, convertir a 1-based
                            const page = pageIndex + 2; // 0 -> página 2 (Laravel)
                            onPageChange?.(page);
                        }}
                        disabled={pageIndex + 1 >= pageCount}
                    >
                        Siguiente
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-between py-4">
            <div className="text-muted-foreground text-sm">
                Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                    Anterior
                </Button>
                <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                    Siguiente
                </Button>
            </div>
        </div>
    );
}