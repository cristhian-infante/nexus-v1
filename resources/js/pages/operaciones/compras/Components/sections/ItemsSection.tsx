// pages/operaciones/compras/Components/sections/ItemsSection.tsx

import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Search,
  X,
  ChevronDown,
  Sparkles,
  AlertTriangle,
  StickyNote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatMonto } from "@/lib/formatters";
import {
  CompraItemForm,
  EquipoOption,
  ModelTemplate,
  Option,
} from "../../types/compra";

interface Props {
  items: CompraItemForm[];
  equiposDisponibles: EquipoOption[];
  empresas: Option[];
  templates: Record<number, ModelTemplate>;
  errors: Record<string, string | undefined>;
  onAdd: (equipo: EquipoOption) => void;
  onRemove: (equipoId: number) => void;
  onUpdate: (equipoId: number, field: keyof CompraItemForm, value: string) => void;
  moneda: string;
  tipoCompra: string;
  excedeTotal: boolean;
  sumaItems: number;
  totalCompra: number;
}

export function ItemsSection({
  items,
  equiposDisponibles,
  empresas,
  templates,
  errors,
  onAdd,
  onRemove,
  onUpdate,
  moneda,
  tipoCompra,
  excedeTotal,
  sumaItems,
  totalCompra,
}: Props) {
  const [search, setSearch] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);

  // Flags de contexto
  const esAlquiler = tipoCompra === 'ALQUILER';
  const esUSD = moneda === 'USD';

  const habilitarCompraSoles = !esAlquiler && !esUSD;
  const habilitarCompraDolares = !esAlquiler && esUSD;
  const habilitarAlquilerSoles = esAlquiler && !esUSD;
  const habilitarAlquilerDolares = esAlquiler && esUSD;

  const selectedIds = useMemo(
    () => new Set(items.map((i) => i.equipo_id)),
    [items]
  );

  const filteredEquipos = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return equiposDisponibles;
    return equiposDisponibles.filter(
      (e) =>
        e.label.toLowerCase().includes(term) ||
        e.sublabel.toLowerCase().includes(term) ||
        (e.serie ?? '').toLowerCase().includes(term)
    );
  }, [search, equiposDisponibles]);

  const toggleEquipo = (equipo: EquipoOption, checked: boolean) => {
    if (checked) onAdd(equipo);
    else onRemove(equipo.id);
  };

  const isInherited = (item: CompraItemForm): boolean => {
    const modelId = item.equipo.modelo_id;
    if (!modelId) return false;
    const t = templates[modelId];
    if (!t) return false;
    return (
      t.precio_compra_soles === item.precio_compra_soles &&
      t.precio_compra_dolares === item.precio_compra_dolares &&
      t.garantia_meses === item.garantia_meses
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Equipos de la compra</CardTitle>
          <CardDescription>
            {items.length === 0
              ? 'Vincula los equipos ya registrados que forman parte de esta compra.'
              : `${items.length} equipo${items.length === 1 ? '' : 's'} agregado${items.length === 1 ? '' : 's'}. Al agregar otro del mismo modelo, se heredan los valores.`}
          </CardDescription>
        </div>

        <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!moneda || !tipoCompra}
            >
              Agregar equipos <ChevronDown className="size-4 ml-1" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[28rem] p-0">
            <div className="flex items-center gap-2 border-b px-3 py-2">
              <Search className="size-4 text-muted-foreground" />
              <Input
                autoFocus
                placeholder="Buscar por etiqueta, modelo o serie..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 border-0 shadow-none focus-visible:ring-0 px-0"
              />
            </div>
            <div className="max-h-80 overflow-y-auto">
              {filteredEquipos.length === 0 && (
                <p className="text-sm text-muted-foreground p-4">
                  No se encontraron equipos.
                </p>
              )}
              {filteredEquipos.map((equipo) => {
                const checked = selectedIds.has(equipo.id);
                return (
                  <label
                    key={equipo.id}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-muted/50 cursor-pointer text-sm"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(value) => toggleEquipo(equipo, !!value)}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{equipo.label}</span>
                      <span className="text-xs text-muted-foreground">
                        {equipo.sublabel}
                      </span>
                      {equipo.serie && (
                        <span className="text-xs text-muted-foreground">
                          S/N: {equipo.serie}
                        </span>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </PopoverContent>
        </Popover>
      </CardHeader>

      <CardContent>
        {/* Banner de alerta si excede */}
        {excedeTotal && (
          <div className="mb-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            <AlertTriangle className="size-4 mt-0.5 shrink-0" />
            <span>
              <strong>La suma de los items excede el total de la compra.</strong>{" "}
              Suma actual: <strong>{formatMonto(sumaItems)}</strong> · Total: <strong>{formatMonto(totalCompra)}</strong>.
              Ajusta los precios o corrige el total en Montos.
            </span>
          </div>
        )}

        {errors.items && (
          <p className="text-sm text-destructive mb-3">{errors.items}</p>
        )}

        {items.length === 0 ? (
          <div className="rounded-md border border-dashed py-8 text-center text-sm text-muted-foreground">
            {!moneda || !tipoCompra
              ? 'Primero selecciona la moneda y el tipo de compra en las secciones anteriores.'
              : 'Sin equipos agregados. Usa "Agregar equipos" para vincularlos a esta compra.'}
          </div>
        ) : (
          <div className="rounded-md border overflow-hidden">
            <div className="max-h-[500px] overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur z-10">
                  <TableRow>
                    <TableHead className="min-w-56">Equipo</TableHead>
                    <TableHead className="min-w-44">Empresa</TableHead>
                    <TableHead className="min-w-28">P. compra S/</TableHead>
                    <TableHead className="min-w-28">P. compra $</TableHead>
                    <TableHead className="min-w-28">P. alquiler S/</TableHead>
                    <TableHead className="min-w-28">P. alquiler $</TableHead>
                    <TableHead className="min-w-24">Garantía (m)</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item, index) => {
                    const inherited = isInherited(item);
                    return (
                      <TableRow key={item.equipo_id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                              <span className="font-medium">
                                {item.equipo.label}
                              </span>
                              {inherited && (
                                <span title="Valores heredados del primer equipo del mismo modelo">
                                  <Sparkles className="size-3.5 text-amber-500" />
                                </span>
                              )}

                              {/* ✅ POPOVER DE OBSERVACIONES */}
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className={cn(
                                      "h-6 w-6 shrink-0",
                                      item.observaciones
                                        ? "text-amber-600 hover:text-amber-700"
                                        : "text-muted-foreground/40 hover:text-muted-foreground"
                                    )}
                                    title={
                                      item.observaciones
                                        ? "Ver/editar observaciones"
                                        : "Agregar observación"
                                    }
                                  >
                                    <StickyNote className="size-3.5" />
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-80" align="start">
                                  <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                      Observaciones del equipo
                                    </label>
                                    <Textarea
                                      value={item.observaciones}
                                      onChange={(e) =>
                                        onUpdate(
                                          item.equipo_id,
                                          'observaciones',
                                          e.target.value
                                        )
                                      }
                                      placeholder="Ej: Equipo con detalle en la pantalla, revisar al recibir..."
                                      rows={4}
                                      className="resize-none text-sm"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                      {item.observaciones.length} caracteres
                                    </p>
                                  </div>
                                </PopoverContent>
                              </Popover>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {item.equipo.sublabel}
                            </span>
                            {item.equipo.serie && (
                              <span className="text-xs text-muted-foreground">
                                S/N: {item.equipo.serie}
                              </span>
                            )}
                          </div>
                        </TableCell>

                        <TableCell>
                          <Select
                            value={item.empresa_id}
                            onValueChange={(value) =>
                              onUpdate(item.equipo_id, 'empresa_id', value)
                            }
                          >
                            <SelectTrigger className="h-8">
                              <SelectValue placeholder="Seleccione..." />
                            </SelectTrigger>
                            <SelectContent>
                              {empresas.map((emp) => (
                                <SelectItem key={emp.id} value={String(emp.id)}>
                                  {emp.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors[`items.${index}.empresa_id`] && (
                            <p className="text-xs text-destructive mt-1">
                              {errors[`items.${index}.empresa_id`]}
                            </p>
                          )}
                        </TableCell>

                        {/* P. compra S/ */}
                        <TableCell>
                          <Input
                            className="h-8"
                            type="number"
                            step="0.01"
                            value={item.precio_compra_soles}
                            onChange={(e) =>
                              onUpdate(item.equipo_id, 'precio_compra_soles', e.target.value)
                            }
                            disabled={!habilitarCompraSoles}
                            placeholder={habilitarCompraSoles ? '' : '—'}
                          />
                          {errors[`items.${index}.precio_compra_soles`] && (
                            <p className="text-xs text-destructive mt-1">{errors[`items.${index}.precio_compra_soles`]}</p>
                          )}
                        </TableCell>

                        {/* P. compra $ */}
                        <TableCell>
                          <Input
                            className="h-8"
                            type="number"
                            step="0.01"
                            value={item.precio_compra_dolares}
                            onChange={(e) =>
                              onUpdate(item.equipo_id, 'precio_compra_dolares', e.target.value)
                            }
                            disabled={!habilitarCompraDolares}
                            placeholder={habilitarCompraDolares ? '' : '—'}
                          />
                          {errors[`items.${index}.precio_compra_dolares`] && (
                            <p className="text-xs text-destructive mt-1">{errors[`items.${index}.precio_compra_dolares`]}</p>
                          )}
                        </TableCell>

                        {/* P. alquiler S/ */}
                        <TableCell>
                          <Input
                            className="h-8"
                            type="number"
                            step="0.01"
                            value={item.precio_alquiler_soles}
                            onChange={(e) =>
                              onUpdate(item.equipo_id, 'precio_alquiler_soles', e.target.value)
                            }
                            disabled={!habilitarAlquilerSoles}
                            placeholder={habilitarAlquilerSoles ? '' : '—'}
                          />
                          {errors[`items.${index}.precio_alquiler_soles`] && (
                            <p className="text-xs text-destructive mt-1">{errors[`items.${index}.precio_alquiler_soles`]}</p>
                          )}
                        </TableCell>

                        {/* P. alquiler $ */}
                        <TableCell>
                          <Input
                            className="h-8"
                            type="number"
                            step="0.01"
                            value={item.precio_alquiler_dolares}
                            onChange={(e) =>
                              onUpdate(item.equipo_id, 'precio_alquiler_dolares', e.target.value)
                            }
                            disabled={!habilitarAlquilerDolares}
                            placeholder={habilitarAlquilerDolares ? '' : '—'}
                          />
                          {errors[`items.${index}.precio_alquiler_dolares`] && (
                            <p className="text-xs text-destructive mt-1">{errors[`items.${index}.precio_alquiler_dolares`]}</p>
                          )}
                        </TableCell>

                        <TableCell>
                          <Input
                            className="h-8"
                            type="number"
                            min={0}
                            value={item.garantia_meses}
                            onChange={(e) =>
                              onUpdate(item.equipo_id, 'garantia_meses', e.target.value)
                            }
                          />
                          {errors[`items.${index}.garantia_meses`] && (
                            <p className="text-xs text-destructive mt-1">{errors[`items.${index}.garantia_meses`]}</p>
                          )}
                        </TableCell>

                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => onRemove(item.equipo_id)}
                          >
                            <X className="size-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}