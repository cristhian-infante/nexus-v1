import { Button } from "@/components/ui/button";
import {
    Eye,
    MoreHorizontal,
    Pencil,
    UserPlus,
    CalendarPlus,
    ArrowLeftToLine,
    Wrench,
    Archive,
    RotateCcw,
    XCircle,
    CheckCircle2,
    Hammer,
    CircleSlash,
    Power,
    Printer,
    BadgeDollarSign,
    FileSignature,
} from "lucide-react";
import { useState } from "react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
    DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { usePermissions } from "@/hooks/use-permissions";
import { router } from "@inertiajs/react";
import inventario from "@/routes/inventario";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import AsignarEquipoDialog from "@/pages/inventario/asignaciones/components/dialogs/AsignarEquipoDialog";
import DevolverEquipoDialog from "@/pages/inventario/asignaciones/components/dialogs/DevolverEquipoDialog";
import { EstadoChangeDialog } from "../dialogs/EstadoChangeDialog";
import { ImprimirEtiquetasDialog } from "../etiquetas/ImprimirEtiquetasDialog";
import { VenderEquipoDialog } from "../dialogs/VenderEquipoDialog";
import { Equipo } from "../../types";

interface ActionMenuProps {
    equipo: Equipo;
    onAction?: (action: string) => void;
}

// ============================================================
//  Estados reales (alineados con Equipo::ESTADOS del backend)
// ============================================================
const ESTADOS = {
    DISPONIBLE: "DISPONIBLE",
    ASIGNADO: "ASIGNADO",
    RESERVADO: "RESERVADO",
    INOPERATIVO: "INOPERATIVO",
    EN_MANTENIMIENTO: "EN_MANTENIMIENTO",
    EN_REPARACION: "EN_REPARACION",
    INACTIVO: "INACTIVO",
    BAJA: "BAJA",
} as const;


// Estados con motivo obligatorio
const ESTADOS_CON_MOTIVO = ["RESERVADO", "INOPERATIVO", "INACTIVO", "BAJA", "EN_REPARACION"];

export default function ActionMenu({ equipo, onAction }: ActionMenuProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { can } = usePermissions();

    // Dialogs
    const [estadoDialogOpen, setEstadoDialogOpen] = useState(false);
    const [nuevoEstado, setNuevoEstado] = useState<string>("");
    const [dialogOpenAsignar, setDialogOpenAsignar] = useState(false);
    const [dialogOpenDevolver, setDialogOpenDevolver] = useState(false);
    const [selectedEquipo, setSelectedEquipo] = useState<Equipo | null>(null);
    const [etiquetaOpen, setEtiquetaOpen] = useState(false);
    const [venderOpen, setVenderOpen] = useState(false);

    const estado = equipo.estado;
    const isDisponible = estado === ESTADOS.DISPONIBLE;
    const isReservado = estado === ESTADOS.RESERVADO;
    // Reservado por una venta en curso: ya tiene comprador, no se asigna ni se libera desde aquí
    const isReservadoPorVenta = isReservado && (equipo.asignacion_actual as { tipo_asignacion?: string } | null)?.tipo_asignacion === "VENTA";
    const isAsignado = estado === ESTADOS.ASIGNADO;
    const isMantenimiento = estado === ESTADOS.EN_MANTENIMIENTO;
    const isReparacion = estado === ESTADOS.EN_REPARACION;
    const isInoperativo = estado === ESTADOS.INOPERATIVO;
    const isInactivo = estado === ESTADOS.INACTIVO;
    const isBaja = estado === ESTADOS.BAJA;

    const getEstadoColor = () => {
        if (isDisponible) return "text-green-600 border-green-200 bg-green-50";
        if (isReservado) return "text-blue-600 border-blue-200 bg-blue-50";
        if (isAsignado) return "text-purple-600 border-purple-200 bg-purple-50";
        if (isMantenimiento) return "text-yellow-600 border-yellow-200 bg-yellow-50";
        if (isReparacion) return "text-orange-600 border-orange-200 bg-orange-50";
        if (isInoperativo) return "text-red-600 border-red-200 bg-red-50";
        if (isInactivo) return "text-gray-600 border-gray-200 bg-gray-50";
        if (isBaja) return "text-gray-600 border-gray-200 bg-gray-100";
        return "text-gray-600";
    };

    const handleShow = () => {
        setMenuOpen(false);
        router.visit(inventario.equipos.show(equipo.etiqueta));
    };

    const handleImprimirEtiqueta = () => {
        setMenuOpen(false);
        setEtiquetaOpen(true);
    };

    const handleEdit = () => {
        setMenuOpen(false);
        router.visit(inventario.equipos.edit(equipo.etiqueta));
    };

    // Abre el dialog de cambio de estado
    const abrirCambioEstado = (nuevo: string) => {
        setMenuOpen(false);
        setNuevoEstado(nuevo);
        setEstadoDialogOpen(true);
        onAction?.(`cambiarEstado:${nuevo}`);
    };

    // Asignar / Devolver
    const handleAsignar = () => {
        setMenuOpen(false);
        setSelectedEquipo(equipo);
        setDialogOpenAsignar(true);
    };

    const handleDevolver = () => {
        setMenuOpen(false);
        setSelectedEquipo(equipo);
        setDialogOpenDevolver(true);
    };

    return (
        <>
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-60">
                    {/* Header: etiqueta + estado */}
                    <DropdownMenuLabel className="flex items-center justify-between">
                        <span className="text-xs font-normal text-muted-foreground">
                            {equipo.etiqueta}
                        </span>
                        <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0", getEstadoColor())}>
                            {estado}
                        </Badge>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    {/* Grupo: Ver / Editar */}
                    <DropdownMenuGroup>
                        <DropdownMenuItem onSelect={handleShow}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver detalle
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={handleEdit} disabled={!can("inventario.equipos.editar")}>
                            <Pencil className="mr-2 h-4 w-4" />
                            Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={handleImprimirEtiqueta} disabled={!can("inventario.equipos.ver-detalle")}>
                            <Printer className="mr-2 h-4 w-4" />
                            Imprimir etiqueta
                        </DropdownMenuItem>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    {/* Grupo: acciones según estado */}
                    <DropdownMenuGroup>

                        {/* ============ DISPONIBLE ============ */}
                        {isDisponible && (
                            <>
                                <DropdownMenuItem onSelect={handleAsignar} disabled={!can("inventario.equipos.asignar")}>
                                    <UserPlus className="mr-2 h-4 w-4" />
                                    Asignar
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.RESERVADO)} disabled={!can("inventario.equipos.reservar")}>
                                    <CalendarPlus className="mr-2 h-4 w-4" />
                                    Reservar
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onSelect={() => {
                                        setMenuOpen(false);
                                        setTimeout(() => setVenderOpen(true), 50);
                                    }}
                                    disabled={!can("inventario.equipos.vender")}
                                >
                                    <BadgeDollarSign className="mr-2 h-4 w-4" />
                                    Vender
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.EN_MANTENIMIENTO)} disabled={!can("inventario.equipos.mantenimiento")}>
                                    <Wrench className="mr-2 h-4 w-4" />
                                    Enviar a mantenimiento
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.EN_REPARACION)} disabled={!can("inventario.equipos.reparacion")}>
                                    <Hammer className="mr-2 h-4 w-4" />
                                    Enviar a reparación
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.INACTIVO)} className="text-amber-600">
                                    <CircleSlash className="mr-2 h-4 w-4" />
                                    Marcar inactivo
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ RESERVADO POR VENTA ============ */}
                        {isReservadoPorVenta && (
                            <DropdownMenuItem
                                onSelect={() => {
                                    setMenuOpen(false);
                                    router.visit(inventario.actas.admin.index({ query: { tipo_documento: "VENTA", buscar: equipo.etiqueta } }));
                                }}
                            >
                                <FileSignature className="mr-2 h-4 w-4" />
                                Venta pendiente de firma
                            </DropdownMenuItem>
                        )}

                        {/* ============ RESERVADO ============ */}
                        {isReservado && !isReservadoPorVenta && (
                            <>
                                <DropdownMenuItem onSelect={handleAsignar} disabled={!can("inventario.equipos.asignar")}>
                                    <UserPlus className="mr-2 h-4 w-4" />
                                    Asignar
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.DISPONIBLE)}>
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Cancelar reserva
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ ASIGNADO ============ */}
                        {isAsignado && (
                            <>
                                <DropdownMenuItem onSelect={handleDevolver} disabled={!can("inventario.equipos.devolver")}>
                                    <ArrowLeftToLine className="mr-2 h-4 w-4" />
                                    Devolver
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.EN_MANTENIMIENTO)} disabled={!can("inventario.equipos.mantenimiento")}>
                                    <Wrench className="mr-2 h-4 w-4" />
                                    Enviar a mantenimiento
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.EN_REPARACION)} disabled={!can("inventario.equipos.reparacion")}>
                                    <Hammer className="mr-2 h-4 w-4" />
                                    Enviar a reparación
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ EN_MANTENIMIENTO ============ */}
                        {isMantenimiento && (
                            <>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.DISPONIBLE)} className="text-green-600">
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Finalizar mantenimiento
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.EN_REPARACION)} disabled={!can("inventario.equipos.reparacion")}>
                                    <Hammer className="mr-2 h-4 w-4" />
                                    Pasar a reparación
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.INOPERATIVO)} className="text-red-600">
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Marcar inoperativo
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ EN_REPARACION ============ */}
                        {isReparacion && (
                            <>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.DISPONIBLE)} className="text-green-600">
                                    <CheckCircle2 className="mr-2 h-4 w-4" />
                                    Reparado → Disponible
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.INOPERATIVO)} className="text-red-600">
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Inoperativo (sin solución)
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.BAJA)} className="text-red-600">
                                    <Archive className="mr-2 h-4 w-4" />
                                    Dar de baja
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ INOPERATIVO (nuevo flujo) ============ */}
                        {isInoperativo && (
                            <>
                                <DropdownMenuItem
                                    onSelect={() => abrirCambioEstado(ESTADOS.EN_REPARACION)}
                                    disabled={!can("inventario.equipos.reparacion")}
                                >
                                    <Hammer className="mr-2 h-4 w-4" />
                                    Enviar a reparación
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onSelect={() => abrirCambioEstado(ESTADOS.INACTIVO)}
                                    className="text-amber-600"
                                >
                                    <CircleSlash className="mr-2 h-4 w-4" />
                                    Marcar inactivo
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ INACTIVO ============ */}
                        {isInactivo && (
                            <>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.DISPONIBLE)} className="text-green-600">
                                    <Power className="mr-2 h-4 w-4" />
                                    Reactivar → Disponible
                                </DropdownMenuItem>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.BAJA)} className="text-red-600">
                                    <Archive className="mr-2 h-4 w-4" />
                                    Dar de baja
                                </DropdownMenuItem>
                            </>
                        )}

                        {/* ============ BAJA ============ */}
                        {isBaja && (
                            <>
                                <DropdownMenuItem onSelect={() => abrirCambioEstado(ESTADOS.DISPONIBLE)} className="text-green-600">
                                    <RotateCcw className="mr-2 h-4 w-4" />
                                    Reactivar → Disponible
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Dialog: cambio de estado con motivo */}
            {estadoDialogOpen && (
                <EstadoChangeDialog
                    open={estadoDialogOpen}
                    onOpenChange={setEstadoDialogOpen}
                    equipo={equipo}
                    nuevoEstado={nuevoEstado}
                />
            )}

            {/* Dialog: asignar */}
            {selectedEquipo && dialogOpenAsignar && (
                <AsignarEquipoDialog
                    open={dialogOpenAsignar}
                    onOpenChange={(open) => {
                        setDialogOpenAsignar(open);
                        if (!open) setSelectedEquipo(null);
                    }}
                    equipo={selectedEquipo}
                    onSuccess={() => {
                        setDialogOpenAsignar(false);
                        setSelectedEquipo(null);
                        router.reload({ preserveScroll: true });
                    }}
                    onCancel={() => {
                        setDialogOpenAsignar(false);
                        setSelectedEquipo(null);
                    }}
                />
            )}

            {/* Dialog: imprimir etiqueta (se monta solo al abrir para no pedir datos por cada fila) */}
            {etiquetaOpen && (
                <ImprimirEtiquetasDialog
                    open={etiquetaOpen}
                    onOpenChange={setEtiquetaOpen}
                    query={{ equipos: equipo.etiqueta }}
                />
            )}

            {/* Dialog: vender */}
            {venderOpen && <VenderEquipoDialog equipo={equipo} open={venderOpen} onOpenChange={setVenderOpen} />}

            {/* Dialog: devolver */}
            {selectedEquipo?.asignacion_actual && dialogOpenDevolver && (
                <DevolverEquipoDialog
                    equipo={selectedEquipo}
                    isOpen={dialogOpenDevolver}
                    onClose={() => {
                        setDialogOpenDevolver(false);
                        setSelectedEquipo(null);
                    }}
                    onSuccess={() => {
                        setDialogOpenDevolver(false);
                        setSelectedEquipo(null);
                        router.reload({ preserveScroll: true });
                    }}
                    asignacionId={selectedEquipo.asignacion_actual.id}
                />
            )}
        </>
    );
}