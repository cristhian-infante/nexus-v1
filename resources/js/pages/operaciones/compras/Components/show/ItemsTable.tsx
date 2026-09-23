// pages/operaciones/compras/Components/show/ItemsTable.tsx

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Laptop,
  PackageOpen,
  ShieldCheck,
  StickyNote,
  User,
} from "lucide-react";
import { CompraItem } from "../../types/compra";
import { formatMonto } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { SectionCard } from "./SectionCard";
import { ESTADO_EQUIPO_CLASS, formatMeses, resumenGarantia, specsEquipo } from "./utils";

interface Props {
  items: CompraItem[];
  moneda?: string;
}

type PrecioKey =
  | "precio_compra_soles"
  | "precio_compra_dolares"
  | "precio_alquiler_soles"
  | "precio_alquiler_dolares";

const COLUMNAS_PRECIO: { key: PrecioKey; label: string; moneda: "PEN" | "USD" }[] = [
  { key: "precio_compra_soles", label: "P. compra (S/)", moneda: "PEN" },
  { key: "precio_compra_dolares", label: "P. compra ($)", moneda: "USD" },
  { key: "precio_alquiler_soles", label: "P. alquiler (S/)", moneda: "PEN" },
  { key: "precio_alquiler_dolares", label: "P. alquiler ($)", moneda: "USD" },
];

const PAGE_SIZES = [10, 25, 50, 100];
const COLUMNAS_FIJAS = 4; // #, Equipo, Asignado a, Empresa

export function ItemsTable({ items, moneda = "PEN" }: Props) {
  const [pageSize, setPageSize] = useState(25);
  const [page, setPage] = useState(1);

  // Solo se muestran las columnas de precio que tienen al menos un valor
  const columnasPrecio = useMemo(() => {
    const conDatos = COLUMNAS_PRECIO.filter((c) => items.some((i) => Number(i[c.key]) > 0));
    if (conDatos.length) return conDatos;
    return COLUMNAS_PRECIO.filter((c) => c.key.startsWith("precio_compra") && c.moneda === moneda);
  }, [items, moneda]);

  const totales = useMemo(
    () =>
      Object.fromEntries(
        columnasPrecio.map((c) => [c.key, items.reduce((acc, i) => acc + Number(i[c.key] ?? 0), 0)])
      ) as Record<PrecioKey, number>,
    [items, columnasPrecio]
  );

  // Si todos tienen la misma garantía ya se muestra en "Garantía y condiciones"
  const garantia = resumenGarantia(items);
  const mostrarGarantia = !garantia.uniforme;

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const pageSafe = Math.min(page, totalPages);
  const inicio = (pageSafe - 1) * pageSize;
  const itemsPagina = useMemo(() => items.slice(inicio, inicio + pageSize), [items, inicio, pageSize]);
  const mostrarPaginacion = items.length > PAGE_SIZES[0];

  const descripcion = `${items.length} ${items.length === 1 ? "equipo" : "equipos"}${garantia.uniforme && garantia.meses ? ` · garantía de ${formatMeses(garantia.meses)} cada uno` : ""
    }`;

  return (
    <SectionCard icon={Laptop} title="Equipos de la compra" description={descripcion} contentClassName="p-0">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
          <PackageOpen className="size-8 text-muted-foreground/40" />
          <p className="text-sm font-medium">Sin equipos vinculados</p>
          <p className="text-xs text-muted-foreground">Agrega equipos a esta compra desde Editar.</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="w-10 pl-5 text-right">#</TableHead>
                  <TableHead className="min-w-64">Equipo</TableHead>
                  <TableHead className="min-w-40">Asignado a</TableHead>
                  <TableHead className="min-w-48">Empresa</TableHead>
                  {columnasPrecio.map((c) => (
                    <TableHead key={c.key} className="text-right whitespace-nowrap">{c.label}</TableHead>
                  ))}
                  {mostrarGarantia && <TableHead className="pr-5 text-right">Garantía</TableHead>}
                </TableRow>
              </TableHeader>

              <TableBody>
                {itemsPagina.map((item, idx) => {
                  const equipo = item.equipo;
                  const modelo = equipo?.modelo;
                  const specs = specsEquipo(item);

                  return (
                    <TableRow key={item.id ?? item.equipo_id} className="align-top">
                      <TableCell className="pl-5 pt-4 text-right text-xs text-muted-foreground tabular-nums">
                        {inicio + idx + 1}
                      </TableCell>

                      {/* Equipo */}
                      <TableCell className="py-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                            <Laptop className="size-4" />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold">{equipo?.etiqueta ?? `Equipo #${item.equipo_id}`}</span>
                              {equipo?.estado && (
                                <Badge
                                  variant="outline"
                                  className={cn("h-5 px-1.5 text-[11px] font-medium", ESTADO_EQUIPO_CLASS[equipo.estado])}
                                >
                                  {equipo.estado.charAt(0) + equipo.estado.slice(1).toLowerCase()}
                                </Badge>
                              )}
                              {item.observaciones && <ObservacionPopover texto={item.observaciones} />}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {[modelo?.fabricante?.nombre, modelo?.nombre].filter(Boolean).join(" ") || "Modelo no registrado"}
                              {equipo?.numero_serie && (
                                <>
                                  <span className="mx-1.5 text-border">|</span>
                                  S/N <span className="tabular-nums text-foreground/80">{equipo.numero_serie}</span>
                                </>
                              )}
                            </p>
                            {specs.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-0.5">
                                {specs.map((s) => (
                                  <span key={s} className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                                    {s}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Asignado a */}
                      <TableCell className="py-3">
                        {equipo?.nombre_usuario_pc ? (
                          <div className="space-y-0.5">
                            <p className="inline-flex items-center gap-1.5 text-sm">
                              <User className="size-3.5 text-muted-foreground" />
                              {equipo.nombre_usuario_pc}
                            </p>
                            {equipo.nombre_pc && <p className="pl-5 text-xs text-muted-foreground">{equipo.nombre_pc}</p>}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>

                      {/* Empresa */}
                      <TableCell className="py-3">
                        {item.empresa ? (
                          <div className="space-y-0.5">
                            <p className="text-sm" title={item.empresa.razon_social}>
                              {item.empresa.razon_social}
                            </p>
                            {item.empresa.ruc && (
                              <p className="text-xs text-muted-foreground tabular-nums">RUC {item.empresa.ruc.trim()}</p>
                            )}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>

                      {columnasPrecio.map((c) => (
                        <TableCell key={c.key} className="py-3 pt-4 text-right font-medium tabular-nums">
                          {item[c.key] ? formatMonto(item[c.key]!) : <span className="text-muted-foreground">—</span>}
                        </TableCell>
                      ))}

                      {mostrarGarantia && (
                        <TableCell className="pr-5 pt-4 text-right">
                          {item.garantia_meses ? (
                            <Badge variant="outline" className={ESTADO_EQUIPO_CLASS.DISPONIBLE}>
                              <ShieldCheck className="mr-1 size-3" />
                              {formatMeses(item.garantia_meses)}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>

              <TableFooter>
                <TableRow className="bg-muted/40 font-semibold hover:bg-muted/40">
                  <TableCell colSpan={COLUMNAS_FIJAS} className="pl-5">
                    Total equipos
                  </TableCell>
                  {columnasPrecio.map((c) => (
                    <TableCell key={c.key} className="text-right tabular-nums">
                      {formatMonto(totales[c.key])}
                    </TableCell>
                  ))}
                  {mostrarGarantia && <TableCell />}
                </TableRow>
              </TableFooter>
            </Table>
          </div>

          {mostrarPaginacion && (
            <div className="flex flex-col-reverse items-center justify-between gap-3 border-t px-5 py-3 sm:flex-row">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>
                  <span className="font-medium text-foreground tabular-nums">
                    {inicio + 1}–{Math.min(inicio + pageSize, items.length)}
                  </span>{" "}
                  de <span className="font-medium text-foreground tabular-nums">{items.length}</span>
                </span>
                <Select
                  value={String(pageSize)}
                  onValueChange={(v) => {
                    setPageSize(Number(v));
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="h-8 w-[76px]" aria-label="Filas por página">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PAGE_SIZES.map((s) => (
                      <SelectItem key={s} value={String(s)}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="mr-2 text-sm text-muted-foreground tabular-nums">
                  Página {pageSafe} de {totalPages}
                </span>
                <PagBtn onClick={() => setPage(1)} disabled={pageSafe === 1} label="Primera página" icon={ChevronsLeft} />
                <PagBtn onClick={() => setPage(pageSafe - 1)} disabled={pageSafe === 1} label="Página anterior" icon={ChevronLeft} />
                <PagBtn onClick={() => setPage(pageSafe + 1)} disabled={pageSafe === totalPages} label="Página siguiente" icon={ChevronRight} />
                <PagBtn onClick={() => setPage(totalPages)} disabled={pageSafe === totalPages} label="Última página" icon={ChevronsRight} />
              </div>
            </div>
          )}
        </>
      )}
    </SectionCard>
  );
}

function ObservacionPopover({ texto }: { texto: string }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="text-amber-500 hover:text-amber-600" aria-label="Ver observaciones">
          <StickyNote className="size-3.5" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 text-sm">
        <p className="mb-1 font-medium">Observaciones</p>
        <p className="whitespace-pre-wrap text-muted-foreground">{texto}</p>
      </PopoverContent>
    </Popover>
  );
}

function PagBtn({
  onClick,
  disabled,
  label,
  icon: Icon,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  icon: typeof ChevronLeft;
}) {
  return (
    <Button variant="outline" size="icon" className="size-8" onClick={onClick} disabled={disabled} aria-label={label}>
      <Icon className="size-4" />
    </Button>
  );
}