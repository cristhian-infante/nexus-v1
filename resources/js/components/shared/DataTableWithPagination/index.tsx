import { DataTable } from '@/components/ui/DataTable/DataTable';
import { FiltersCard } from '@/components/ui/filters/FiltersCard';
import { useServerTable } from '@/hooks/use-server-table';
import type { ColumnDef } from '@tanstack/react-table';
import type { PaginatedResponse } from '@/types/pagination';
import type { FilterConfig, FilterValues } from '@/types/filters';
import { ReactNode } from 'react';

interface DataTableWithPaginationProps<TData> {
    columns: ColumnDef<TData>[];
    pagination: PaginatedResponse<TData>;
    search?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    // Filtros
    filters?: FilterConfig[];
    initialFilters?: FilterValues;
    showFilters?: boolean;
    filtersTitle?: string;
    filtersCompact?: boolean;
    // Vista móvil
    renderCard?: (item: TData) => React.ReactNode;
    mobileExpandable?: boolean;
    mobileExpandContent?: (item: TData) => React.ReactNode;
    // Acciones y toolbar
    toolbar?: ReactNode;
    only?: string[];
    renderSubComponent?: (props: { row: any }) => React.ReactNode;
}

export default function DataTableWithPagination<TData>({
    columns,
    pagination,
    search = '',
    searchPlaceholder = 'Buscar...',
    emptyMessage = 'No se encontraron registros',
    filters = [],
    initialFilters = {},
    showFilters = false,
    filtersTitle = 'Filtros',
    filtersCompact = false,
    renderCard,
    mobileExpandable = false,
    mobileExpandContent,
    toolbar,
    only,
    renderSubComponent,
}: DataTableWithPaginationProps<TData>) {
    const {
        searchTerm,
        handleSearch,
        handlePageChange,
        activeFilters,
        handleFilterChange,
        clearFilters,
        activeFilterCount,
    } = useServerTable({
        path: pagination.path,
        search,
        filters: initialFilters,
        only,
    });

    return (
        <div className="space-y-4">
            {/* Filtros */}
            {showFilters && filters.length > 0 && (
                <FiltersCard
                    title={filtersTitle}
                    filters={filters}
                    values={activeFilters}
                    onChange={handleFilterChange}
                    onClear={clearFilters}
                    activeCount={activeFilterCount}
                    compact={filtersCompact}
                />
            )}

            {/* Tabla */}
            <DataTable
                columns={columns}
                data={pagination.data}
                renderSubComponent={renderSubComponent}
                manualPagination={true}
                manualFiltering={true}
                globalFilterValue={searchTerm}
                onGlobalFilterChange={handleSearch}
                searchPlaceholder={searchPlaceholder}
                emptyMessage={emptyMessage}
                toolbar={toolbar}
                serverPagination={{
                    pageIndex: pagination.current_page - 1,
                    pageCount: pagination.last_page,
                    onPageChange: handlePageChange,
                }}
                renderCard={renderCard}
                mobileExpandable={mobileExpandable}
                mobileExpandContent={mobileExpandContent}
            />
        </div>
    );
}