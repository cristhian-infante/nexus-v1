import { usePermissionGuard } from "@/hooks/use-permission-guard";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import { PaginatedResponse } from "@/types/pagination";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Compra } from "./types/compra";
import { MobilePageWrapper } from "@/components/shared/MobilePageWrapper";
import { useMobileList } from "@/hooks/use-mobile-list";
import DataTableWithPagination from "@/components/shared/DataTableWithPagination";
import { ComprasTrashedColumns } from "./Components/ComprasTrashedColumns";
import { Button } from "@/components/ui/button";
import { CompraMobileCard } from "./Components/ComprasMobileCard";

interface Props {
    compras: PaginatedResponse<Compra>;
    search?: string;
}

export default function ComprasTrashed({ compras, search }: Props) {
    usePermissionGuard();
    const [refreshKey, setRefreshKey] = useState(0);

    const handleRefresh = () => setRefreshKey((prev) => prev + 1);

    const mobileList = useMobileList({
        path: compras.path,
        search,
        only: ["compras", "search"],
    });

    return (
        <>
            <Head title="Compras eliminadas" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div>
                            <h1 className="text-2xl font-bold">Papelera de compras</h1>
                            <p className="text-muted-foreground">
                                {compras.total === 0
                                    ? "No hay compras eliminadas"
                                    : `${compras.total} ${compras.total === 1 ? "compra" : "compras"} en la papelera`}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tabla (mismo wrapper que usas en Index) */}
                <MobilePageWrapper
                    data={compras.data}
                    searchTerm={mobileList.searchTerm}
                    onSearchChange={mobileList.handleSearch}
                    onPageChange={mobileList.handlePageChange}
                    currentPage={compras.current_page}
                    lastPage={compras.last_page}
                    renderItem={(compras) => (
                                <CompraMobileCard compra={compras} onUpdate={handleRefresh} variant="trashed" />
                              )}
                    searchPlaceholder="Buscar compras eliminadas..."
                    emptyMessage="No se encontraron compras eliminadas"
                    desktopComponent={
                        <DataTableWithPagination
                            columns={ComprasTrashedColumns({ onUpdate: handleRefresh })}
                            pagination={compras}
                            search={search}
                            searchPlaceholder="Buscar compras eliminadas..."
                            emptyMessage="No se encontraron compras eliminadas"
                        />
                    }
                />
            </div>
        </>
    );
}

ComprasTrashed.layout = {
    breadcrumbs: [
        { title: "Dashboard", href: dashboard() },
        { title: "Operaciones", href: "#" },
        { title: "Compras", href: operaciones.compras.index() },
        { title: "Papelera" },
    ],
};