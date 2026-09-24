// pages/operaciones/compras/Index.tsx

import { Button } from "@/components/ui/button";
import { usePermissionGuard } from "@/hooks/use-permission-guard";
import { usePermissions } from "@/hooks/use-permissions";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import { PaginatedResponse } from "@/types/pagination";
import { Head, router } from "@inertiajs/react";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Compra } from "./types/compra";
import { MobilePageWrapper } from "@/components/shared/MobilePageWrapper";
import { useMobileList } from "@/hooks/use-mobile-list";
import DataTableWithPagination from "@/components/shared/DataTableWithPagination";
import { ComprasColumns } from "./Components/ComprasColums";
import { CompraMobileCard } from "./Components/ComprasMobileCard";
import { useIsMobile } from "@/hooks/use-mobile";
import { MobileFab } from "./Components/MobileFab";
import { Link } from "@inertiajs/react";

interface Props {
  compras: PaginatedResponse<Compra>;
  countDeleted: number;
  search?: string;
}

export default function ComprasIndex({ compras, countDeleted, search }: Props) {
  usePermissionGuard();
  const { can } = usePermissions();
  const [refreshKey, setRefreshKey] = useState(0);
  const isMobile = useIsMobile();

  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

  const handleCreate = () => {
    router.visit(operaciones.compras.create());
  };

  const mobileList = useMobileList({
    path: compras.path,
    search,
    only: ['compras', 'search'],
  });

  return (
    <>
      <Head title="Compra / Alquiler" />
      <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
        {/* Header */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Compra / Alquiler</h1>
            <p className="text-muted-foreground">
              Administra las compras / alquileres de equipos de forma eficiente.
            </p>
          </div>

          {/* Acciones desktop */}
          <div className="hidden md:flex items-center gap-2">
            {can('operaciones.compras.ver-papelera') && countDeleted > 0 && (
              <Link href={operaciones.compras.trashed()}>
                <Button variant="outline">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Papelera ({countDeleted})
                </Button>
              </Link>
            )}
            {can('operaciones.compras.crear') && (
              <Link href={operaciones.compras.create()}>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Registrar Compra / Alquiler
                </Button>
              </Link>
            )}
          </div>
        </div>

        <MobilePageWrapper
          data={compras.data}
          searchTerm={mobileList.searchTerm}
          onSearchChange={mobileList.handleSearch}
          onPageChange={mobileList.handlePageChange}
          currentPage={compras.current_page}
          lastPage={compras.last_page}
          renderItem={(compra) => (
            <CompraMobileCard compra={compra} onUpdate={handleRefresh} />
          )}
          searchPlaceholder="Buscar compras..."
          emptyMessage="No se encontraron compras"
          desktopComponent={
            <DataTableWithPagination
              key={refreshKey}
              columns={ComprasColumns({ onUpdate: handleRefresh })}
              pagination={compras}
              search={search}
              searchPlaceholder="Buscar compras..."
              emptyMessage="No se encontraron compras"
            />
          }
        />
      </div>

      {/* FAB móvil */}
      {isMobile && (
        <MobileFab
          countDeleted={countDeleted}
          canViewTrash={can('operaciones.compras.ver-papelera')}
          canCreate={can('operaciones.compras.crear')}
          onCreateClick={handleCreate}
        />
      )}
    </>
  );
}

ComprasIndex.layout = {
  breadcrumbs: [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Operaciones', href: '#' },
    { title: 'Compras', href: operaciones.compras.index() },
  ],
};