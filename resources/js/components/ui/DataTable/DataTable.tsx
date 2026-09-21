// import * as React from "react";

// import {
//     ColumnDef,
//     ExpandedState,
//     SortingState,
//     flexRender,
//     getCoreRowModel,
//     getExpandedRowModel,
//     getFilteredRowModel,
//     getPaginationRowModel,
//     getSortedRowModel,
//     useReactTable,
// } from "@tanstack/react-table";

// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableHeader,
//     TableRow,
// } from "@/components/ui/table";

// import DataTableToolbar from "./DataTableToolbar";
// import DataTablePagination from "./DataTablePagination";
// import DataTableEmpty from "./DataTableEmpty";
// import { DataTableMobileCard } from "./DataTableMobileCard";
// import { useIsMobile } from "@/hooks/use-mobile";

// interface ServerPagination {
//     pageIndex: number;      // 0-based para TanStack
//     pageCount: number;      // total de páginas (last_page del paginator de Laravel)
//     onPageChange: (page: number) => void; // recibe página 1-based
// }

// interface DataTableProps<TData, TValue> {
//     columns: ColumnDef<TData, TValue>[];
//     data: TData[];
//     searchPlaceholder?: string;
//     emptyMessage?: string;
//     emptyIcon?: React.ComponentType<{ className?: string }>;
//     renderSubComponent?: (props: { row: any }) => React.ReactNode;
//     toolbar?: React.ReactNode;
//     renderCard?: (item: TData) => React.ReactNode;

//     // ── Modo servidor (opcional) ──
//     manualPagination?: boolean;
//     serverPagination?: ServerPagination;
//     manualFiltering?: boolean;
//     globalFilterValue?: string;
//     onGlobalFilterChange?: (value: string) => void;
// }

// export function DataTable<TData, TValue>({
//     columns,
//     data,
//     searchPlaceholder,
//     emptyMessage,
//     emptyIcon,
//     renderSubComponent,
//     toolbar,
//     renderCard,
//     manualPagination = false,
//     serverPagination,
//     manualFiltering = false,
//     globalFilterValue,
//     onGlobalFilterChange,
// }: DataTableProps<TData, TValue>) {

//     const isMobile = useIsMobile();

//     const [sorting, setSorting] = React.useState<SortingState>([]);
//     const [localGlobalFilter, setLocalGlobalFilter] = React.useState("");
//     const [expanded, setExpanded] = React.useState<ExpandedState>({});

//     // Si es manual, el filtro/valor lo controla el padre; si no, estado local de siempre
//     const globalFilter = manualFiltering ? (globalFilterValue ?? "") : localGlobalFilter;
//     const setGlobalFilter = manualFiltering ? (onGlobalFilterChange ?? (() => { })) : setLocalGlobalFilter;

//     const table = useReactTable({
//         data,
//         columns,
//         state: {
//             sorting,
//             globalFilter,
//             expanded,
//             ...(manualPagination && serverPagination
//                 ? { pagination: { pageIndex: serverPagination.pageIndex, pageSize: data.length || 1 } }
//                 : {}),
//         },
//         onSortingChange: setSorting,
//         onGlobalFilterChange: setGlobalFilter,
//         onExpandedChange: setExpanded,
//         getCoreRowModel: getCoreRowModel(),
//         getPaginationRowModel: manualPagination ? undefined : getPaginationRowModel(),
//         getSortedRowModel: getSortedRowModel(),
//         getFilteredRowModel: manualFiltering ? undefined : getFilteredRowModel(),
//         getExpandedRowModel: getExpandedRowModel(),
//         manualPagination,
//         manualFiltering,
//         pageCount: manualPagination ? serverPagination?.pageCount : undefined,
//         autoResetPageIndex: false,
//     });

//     const currentData = table.getRowModel().rows.map(row => row.original);

//     return (
//         <div className="space-y-4">
//             <DataTableToolbar
//                 globalFilter={globalFilter}
//                 setGlobalFilter={setGlobalFilter}
//                 searchPlaceholder={searchPlaceholder}
//             >
//                 {toolbar}
//             </DataTableToolbar>

//             {isMobile && renderCard ? (
//                 <DataTableMobileCard
//                     data={currentData}
//                     renderCard={renderCard}
//                     emptyMessage={emptyMessage}
//                 />
//             ) : (
//                 <div className="rounded-md border overflow-x-auto">
//                     <Table>
//                         <TableHeader>
//                             {table.getHeaderGroups().map((headerGroup) => (
//                                 <TableRow key={headerGroup.id}>
//                                     {headerGroup.headers.map((header) => (
//                                         <TableHead key={header.id}>
//                                             {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
//                                         </TableHead>
//                                     ))}
//                                 </TableRow>
//                             ))}
//                         </TableHeader>
//                         <TableBody>
//                             {table.getRowModel().rows?.length ? (
//                                 table.getRowModel().rows.map((row) => (
//                                     <React.Fragment key={row.id}>
//                                         <TableRow>
//                                             {row.getVisibleCells().map((cell) => (
//                                                 <TableCell key={cell.id}>
//                                                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                                                 </TableCell>
//                                             ))}
//                                         </TableRow>
//                                         {row.getIsExpanded() && renderSubComponent && (
//                                             <TableRow>
//                                                 <TableCell colSpan={columns.length}>
//                                                     {renderSubComponent({ row })}
//                                                 </TableCell>
//                                             </TableRow>
//                                         )}
//                                     </React.Fragment>
//                                 ))
//                             ) : (
//                                 <TableRow>
//                                     <TableCell colSpan={columns.length}>
//                                         <DataTableEmpty icon={emptyIcon} message={emptyMessage} />
//                                     </TableCell>
//                                 </TableRow>
//                             )}
//                         </TableBody>
//                     </Table>
//                 </div>
//             )}

//             {manualPagination && serverPagination ? (
//                 <DataTablePagination
//                     table={table}
//                     manualPagination={true}
//                     pageIndex={serverPagination.pageIndex}
//                     pageCount={serverPagination.pageCount}
//                     onPageChange={serverPagination.onPageChange}
//                 />
//             ) : (
//                 <DataTablePagination table={table} />
//             )}
//         </div>
//     );
// }

// resources/js/components/ui/data-table/DataTable.tsx
import * as React from "react";
import {
    ColumnDef,
    ExpandedState,
    SortingState,
    flexRender,
    getCoreRowModel,
    getExpandedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import DataTableToolbar from "./DataTableToolbar";
import DataTablePagination from "./DataTablePagination";
import DataTableEmpty from "./DataTableEmpty";
import { DataTableMobileCard } from "./DataTableMobileCard";
import { useIsMobile } from "@/hooks/use-mobile";

interface ServerPagination {
    pageIndex: number;
    pageCount: number;
    onPageChange: (page: number) => void;
}

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    searchPlaceholder?: string;
    emptyMessage?: string;
    emptyIcon?: React.ComponentType<{ className?: string }>;
    renderSubComponent?: (props: { row: any }) => React.ReactNode;
    toolbar?: React.ReactNode;
    renderCard?: (item: TData) => React.ReactNode;
    mobileExpandable?: boolean;
    mobileExpandContent?: (item: TData) => React.ReactNode;
    manualPagination?: boolean;
    serverPagination?: ServerPagination;
    manualFiltering?: boolean;
    globalFilterValue?: string;
    onGlobalFilterChange?: (value: string) => void;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    searchPlaceholder,
    emptyMessage,
    emptyIcon,
    renderSubComponent,
    toolbar,
    renderCard,
    mobileExpandable = false,
    mobileExpandContent,
    manualPagination = false,
    serverPagination,
    manualFiltering = false,
    globalFilterValue,
    onGlobalFilterChange,
}: DataTableProps<TData, TValue>) {
    const isMobile = useIsMobile();
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [localGlobalFilter, setLocalGlobalFilter] = React.useState("");
    const [expanded, setExpanded] = React.useState<ExpandedState>({});

    const globalFilter = manualFiltering ? (globalFilterValue ?? "") : localGlobalFilter;
    const setGlobalFilter = manualFiltering ? (onGlobalFilterChange ?? (() => { })) : setLocalGlobalFilter;

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            globalFilter,
            expanded,
            ...(manualPagination && serverPagination
                ? { pagination: { pageIndex: serverPagination.pageIndex, pageSize: data.length || 1 } }
                : {}),
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onExpandedChange: setExpanded,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: manualPagination ? undefined : getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: manualFiltering ? undefined : getFilteredRowModel(),
        getExpandedRowModel: getExpandedRowModel(),
        manualPagination,
        manualFiltering,
        pageCount: manualPagination ? serverPagination?.pageCount : undefined,
        autoResetPageIndex: false,
    });

    const currentData = table.getRowModel().rows.map(row => row.original);

    // ✅ Extraer columnas para móvil
    const mobileColumns = columns.filter(col =>
        col.id !== 'actions' &&
        col.id !== 'expand' &&
        !col.meta?.hideOnMobile
    );

    return (
        <div className="space-y-4">
            <DataTableToolbar
                globalFilter={globalFilter}
                setGlobalFilter={setGlobalFilter}
                searchPlaceholder={searchPlaceholder}
            >
                {toolbar}
            </DataTableToolbar>

            {isMobile && renderCard ? (
                <DataTableMobileCard
                    data={currentData}
                    renderCard={renderCard}
                    emptyMessage={emptyMessage}
                    expandable={mobileExpandable}
                    expandContent={mobileExpandContent}
                />
            ) : (
                <div className="rounded-md border overflow-x-auto">
                    <Table>
                        <TableHeader>
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => {
                                        // ✅ Ocultar columnas en desktop si está configurado
                                        if (header.column.columnDef.meta?.hideOnDesktop) {
                                            return null;
                                        }
                                        return (
                                            <TableHead key={header.id}>
                                                {header.isPlaceholder ? null :
                                                    flexRender(header.column.columnDef.header, header.getContext())
                                                }
                                            </TableHead>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody>
                            {table.getRowModel().rows?.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <React.Fragment key={row.id}>
                                        <TableRow>
                                            {row.getVisibleCells().map((cell) => {
                                                // ✅ Ocultar celdas en desktop si está configurado
                                                if (cell.column.columnDef.meta?.hideOnDesktop) {
                                                    return null;
                                                }
                                                return (
                                                    <TableCell key={cell.id}>
                                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                    </TableCell>
                                                );
                                            })}
                                        </TableRow>
                                        {row.getIsExpanded() && renderSubComponent && (
                                            <TableRow>
                                                <TableCell colSpan={columns.length}>
                                                    {renderSubComponent({ row })}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </React.Fragment>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={columns.length}>
                                        <DataTableEmpty icon={emptyIcon} message={emptyMessage} />
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            )}

            {manualPagination && serverPagination ? (
                <DataTablePagination
                    table={table}
                    manualPagination={true}
                    pageIndex={serverPagination.pageIndex}
                    pageCount={serverPagination.pageCount}
                    onPageChange={serverPagination.onPageChange}
                />
            ) : (
                <DataTablePagination table={table} />
            )}
        </div>
    );
}