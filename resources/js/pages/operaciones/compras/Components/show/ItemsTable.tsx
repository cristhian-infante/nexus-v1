// pages/operaciones/compras/Components/show/ItemsTable.tsx

import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Laptop,
  PackageOpen,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  StickyNote,
} from "lucide-react";
import { CompraItem } from "../../types/compra";
import { formatMonto, simboloMoneda } from "@/lib/formatters";

interface Props {
  items: CompraItem[];
  moneda?: string;
}

const PAGE_SIZES = [10, 25, 50, 100];

export function ItemsTable({ items, moneda = "PEN" }: Props) {
  const simbolo = simboloMoneda(moneda);

  // ============ Estado de paginación ============
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const pageSafe = Math.min(page, totalPages);

  const itemsPaginados = useMemo(() => {
    const start = (pageSafe - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, pageSafe, pageSize]);

  // ============ Totales (sobre TODOS los items, no solo la página) ============
  const totalSoles = useMemo(
    () => items.reduce((acc, i) => acc + Number(i.precio_compra_soles ?? 0), 0),
    [items]
  );
  const totalDolares = useMemo(
    () => items.reduce((acc, i) => acc + Number(i.precio_compra_dolares ?? 0), 0),
    [items]
  );

  // ============ Reset de página al cambiar pageSize ============
  const handlePageSizeChange = (value: string) => {
    setPageSize(Number(value));
    setPage(1);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardIcon
          icon={Laptop}
          title="Equipos de la compra"
          description={`${items.length} ${items.length === 1 ? "equipo" : "equipos"} en esta compra`}
        />
      </CardHeader>

      <CardContent>
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed py-10 text-center">
            <PackageOpen className="size-8 text-muted-foreground/40" />
            <div>
              <p className="text-sm font-medium">Sin equipos vinculados</p>
              <p className="text-xs text-muted-foreground">
                Aún no se han agregado equipos a esta compra.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40">
                    <TableHead className="w-12 text-right">#</TableHead>
                    <TableHead>Equipo</TableHead>
                    <TableHead>Empresa</TableHead>
                    <TableHead className="text-right">P. compra S/</TableHead>
                    <TableHead className="text-right">P. compra $</TableHead>
                    <TableHead className="text-right">P. alquiler S/</TableHead>
                    <TableHead className="text-right">P. alquiler $</TableHead>
                    <TableHead className="text-right">Garantía</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {itemsPaginados.map((item, idx) => {
                    const numeroGlobal =
                      (pageSafe - 1) * pageSize + idx + 1;

                    return (
                      <TableRow
                        key={item.id ?? item.equipo_id}
                        className="transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="text-right text-xs text-muted-foreground tabular-nums">
                          {numeroGlobal}
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                              <Laptop className="size-4" />
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-1.5">
                                <span className="font-medium">
                                  {item.equipo?.etiqueta ?? `Equipo #${item.equipo_id}`}
                                </span>

                                {/* ✅ POPOVER DE OBSERVACIONES */}
                                {item.observaciones && (
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <button
                                        type="button"
                                        className="text-amber-500 hover:text-amber-600"
                                        title="Ver observaciones"
                                      >
                                        <StickyNote className="size-3.5" />
                                      </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-72 text-sm">
                                      <p className="mb-1 font-medium">
                                        Observaciones
                                      </p>
                                      <p className="text-muted-foreground whitespace-pre-wrap">
                                        {item.observaciones}
                                      </p>
                                    </PopoverContent>
                                  </Popover>
                                )}
                              </div>

                              {item.equipo?.numero_serie && (
                                <span className="text-xs tabular-nums text-muted-foreground">
                                  S/N: {item.equipo.numero_serie}
                                </span>
                              )}
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="text-sm">
                          {item.empresa?.razon_social ?? "—"}
                        </TableCell>

                        <TableCell className="text-right tabular-nums">
                          {item.precio_compra_soles
                            ? `${simbolo} ${formatMonto(item.precio_compra_soles)}`
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {item.precio_compra_dolares
                            ? `$ ${formatMonto(item.precio_compra_dolares)}`
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {item.precio_alquiler_soles
                            ? `${simbolo} ${formatMonto(item.precio_alquiler_soles)}`
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {item.precio_alquiler_dolares
                            ? `$ ${formatMonto(item.precio_alquiler_dolares)}`
                            : "—"}
                        </TableCell>

                        <TableCell className="text-right">
                          {item.garantia_meses ? (
                            <Badge
                              variant="outline"
                              className="gap-1 border-emerald-200 bg-emerald-50 text-emerald-700"
                            >
                              <ShieldCheck className="size-3" />
                              {item.garantia_meses} m
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>

                <TableFooter>
                  <TableRow className="bg-muted/40 font-semibold hover:bg-muted/40">
                    <TableCell colSpan={3}>
                      Total ({items.length}{" "}
                      {items.length === 1 ? "equipo" : "equipos"})
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {simbolo} {formatMonto(totalSoles)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      $ {formatMonto(totalDolares)}
                    </TableCell>
                    <TableCell colSpan={3} />
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            {/* ===================== Paginación ===================== */}
            <div className="mt-4 flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
              {/* Info + page size */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>
                  Mostrando{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {(pageSafe - 1) * pageSize + 1}–
                    {Math.min(pageSafe * pageSize, items.length)}
                  </span>{" "}
                  de{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {items.length}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline">Filas:</span>
                  <Select
                    value={String(pageSize)}
                    onValueChange={handlePageSizeChange}
                  >
                    <SelectTrigger className="h-8 w-[70px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PAGE_SIZES.map((size) => (
                        <SelectItem key={size} value={String(size)}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Botones */}
              <div className="flex items-center gap-2">
                <span className="mr-2 text-sm text-muted-foreground">
                  Página{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {pageSafe}
                  </span>{" "}
                  de{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {totalPages}
                  </span>
                </span>

                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage(1)}
                  disabled={pageSafe === 1}
                >
                  <ChevronsLeft className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pageSafe === 1}
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={pageSafe === totalPages}
                >
                  <ChevronRight className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => setPage(totalPages)}
                  disabled={pageSafe === totalPages}
                >
                  <ChevronsRight className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}