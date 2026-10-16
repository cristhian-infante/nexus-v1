// resources/js/pages/operaciones/vacaciones/Show.tsx
// Detalle de unas vacaciones: datos, formato (subir, descargar, revisar y firmar) y acciones según el estado.
import { Head, Link, router } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Ban,
    BadgeDollarSign,
    CalendarDays,
    Download,
    FileSpreadsheet,
    FileUp,
    MessageSquareWarning,
    Pencil,
    PenLine,
    Upload,
    Wallet,
} from 'lucide-react';
import { useRef, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes';
import vacaciones from '@/routes/operaciones/vacaciones';
import { useConfirmStore } from '@/stores/useConfirmStore';
import { fechaHora } from '../../soporte/tickets/components/badges';
import { EstadoVacacionBadge, fechaCorta } from './components/comunes';
import { EditarFechasDialog, MotivoDialog } from './components/dialogos';
import type { VacacionesShowProps } from './types';

function Dato({
    etiqueta,
    valor,
}: {
    etiqueta: string;
    valor: React.ReactNode;
}) {
    return (
        <div>
            <dt className="text-xs text-muted-foreground">{etiqueta}</dt>
            <dd className="mt-0.5 text-sm font-medium">{valor || '—'}</dd>
        </div>
    );
}

/** Botón que abre el selector de archivos y envía el Excel en cuanto se elige. */
function SubirExcel({
    url,
    campo,
    texto,
    variante = 'default',
    aceptar = '.xlsx,.xls',
}: {
    url: string;
    campo: 'formato' | 'firmado';
    texto: string;
    variante?: 'default' | 'outline';
    aceptar?: string;
}) {
    const entrada = useRef<HTMLInputElement>(null);
    const [subiendo, setSubiendo] = useState(false);
    const [error, setError] = useState<string | undefined>();

    const elegir = (archivo: File | undefined) => {
        if (!archivo) {
            return;
        }

        setError(undefined);
        setSubiendo(true);
        router.post(
            url,
            { [campo]: archivo },
            {
                forceFormData: true,
                preserveScroll: true,
                onError: (errores) => setError(errores[campo]),
                onFinish: () => {
                    setSubiendo(false);

                    if (entrada.current) {
                        entrada.current.value = '';
                    }
                },
            },
        );
    };

    return (
        <div className="space-y-1">
            <input
                ref={entrada}
                type="file"
                accept={aceptar}
                className="hidden"
                onChange={(e) => elegir(e.target.files?.[0])}
            />
            <Button
                type="button"
                variant={variante}
                disabled={subiendo}
                onClick={() => entrada.current?.click()}
                className="w-full sm:w-auto"
            >
                {campo === 'formato' ? (
                    <FileUp className="mr-2 size-4" />
                ) : (
                    <Upload className="mr-2 size-4" />
                )}
                {subiendo ? 'Subiendo…' : texto}
            </Button>
            <InputError message={error} />
        </div>
    );
}

export default function VacacionesShow({
    vacacion,
    acciones,
    esColaborador,
}: VacacionesShowProps) {
    const confirmar = useConfirmStore((s) => s.confirm);
    const [observando, setObservando] = useState(false);
    const [anulando, setAnulando] = useState(false);
    const [editando, setEditando] = useState(false);
    const [errorFirma, setErrorFirma] = useState<string | null>(null);
    const [firmando, setFirmando] = useState(false);

    const accion = (
        url: string,
        opciones: { onError?: (e: Record<string, string>) => void } = {},
    ) => router.post(url, {}, { preserveScroll: true, ...opciones });

    const aprobarConFirma = () => {
        setErrorFirma(null);
        setFirmando(true);
        router.post(
            vacaciones.aprobar.url(vacacion.id),
            {},
            {
                preserveScroll: true,
                onError: (errores) =>
                    setErrorFirma(errores.firma ?? errores.estado ?? null),
                onFinish: () => setFirmando(false),
            },
        );
    };

    const observado = vacacion.estado === 'creado' && vacacion.motivo;
    const anulado = vacacion.estado === 'anulado';

    return (
        <>
            <Head title={`Vacaciones ${vacacion.codigo}`} />
            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                        <Link
                            href={
                                esColaborador
                                    ? vacaciones.mias()
                                    : vacaciones.index()
                            }
                            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="size-4" /> Volver
                        </Link>
                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-2xl font-bold">
                                Vacaciones {vacacion.codigo}
                            </h1>
                            <EstadoVacacionBadge
                                estado={vacacion.estado}
                                etiqueta={vacacion.estado_etiqueta}
                            />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {vacacion.descripcion_estado}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {acciones.editar && (
                            <Button
                                variant="outline"
                                onClick={() => setEditando(true)}
                            >
                                <Pencil className="mr-2 size-4" /> Cambiar
                                fechas
                            </Button>
                        )}
                        {acciones.liquidar && (
                            <Button
                                variant="outline"
                                onClick={() =>
                                    confirmar({
                                        icon: 'info',
                                        title: 'Marcar como liquidadas',
                                        message: `Las vacaciones ${vacacion.codigo} de ${vacacion.colaborador} quedan como procesadas en planilla.`,
                                        confirmText: 'Liquidar',
                                        onConfirm: () =>
                                            accion(
                                                vacaciones.liquidar.url(
                                                    vacacion.id,
                                                ),
                                            ),
                                    })
                                }
                            >
                                <Wallet className="mr-2 size-4" /> Liquidar
                            </Button>
                        )}
                        {acciones.negras && (
                            <Button
                                variant="outline"
                                onClick={() =>
                                    confirmar({
                                        title: 'Marcar como negras',
                                        message: `Las vacaciones ${vacacion.codigo} se pagan sin gozarse: no pasarán a gozando.`,
                                        confirmText: 'Marcar como negras',
                                        onConfirm: () =>
                                            accion(
                                                vacaciones.negras.url(
                                                    vacacion.id,
                                                ),
                                            ),
                                    })
                                }
                            >
                                <BadgeDollarSign className="mr-2 size-4" />{' '}
                                Negras
                            </Button>
                        )}
                        {acciones.anular && (
                            <Button
                                variant="outline"
                                className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-950"
                                onClick={() => setAnulando(true)}
                            >
                                <Ban className="mr-2 size-4" /> Anular
                            </Button>
                        )}
                    </div>
                </div>

                {observado && (
                    <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                        <MessageSquareWarning className="mt-0.5 size-5 shrink-0" />
                        <div>
                            <p className="font-semibold">
                                Tu formato fue devuelto con una observación
                            </p>
                            <p className="mt-1 whitespace-pre-line">
                                {vacacion.motivo}
                            </p>
                        </div>
                    </div>
                )}

                {anulado && vacacion.motivo && (
                    <div className="flex gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
                        <Ban className="mt-0.5 size-5 shrink-0" />
                        <div>
                            <p className="font-semibold">
                                Motivo de la anulación
                            </p>
                            <p className="mt-1 whitespace-pre-line">
                                {vacacion.motivo}
                            </p>
                        </div>
                    </div>
                )}

                <div className="grid gap-4 lg:grid-cols-5">
                    <Card className="lg:col-span-3">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <CalendarDays className="size-4 text-muted-foreground" />
                                Datos de las vacaciones
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                                <div className="col-span-2 sm:col-span-3">
                                    <Dato
                                        etiqueta="Colaborador"
                                        valor={vacacion.colaborador}
                                    />
                                </div>
                                <Dato
                                    etiqueta="DNI"
                                    valor={vacacion.documento}
                                />
                                <Dato etiqueta="Cargo" valor={vacacion.cargo} />
                                <Dato
                                    etiqueta="Empresa"
                                    valor={vacacion.empresa}
                                />
                                <Dato
                                    etiqueta="Inicio"
                                    valor={fechaCorta(vacacion.fecha_inicio)}
                                />
                                <Dato
                                    etiqueta="Fin"
                                    valor={fechaCorta(vacacion.fecha_fin)}
                                />
                                <Dato
                                    etiqueta="Días"
                                    valor={`${vacacion.dias} ${vacacion.dias === 1 ? 'día' : 'días'}`}
                                />
                                <div className="col-span-2 sm:col-span-3">
                                    <Dato
                                        etiqueta="Observaciones"
                                        valor={vacacion.observaciones}
                                    />
                                </div>
                                <Dato
                                    etiqueta="Registrado por"
                                    valor={vacacion.creador}
                                />
                            </dl>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <FileSpreadsheet className="size-4 text-muted-foreground" />
                                Formato de vacaciones
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {vacacion.tiene_formato ? (
                                <div className="space-y-2 rounded-lg border p-3">
                                    <p className="truncate text-sm font-medium">
                                        {vacacion.formato_nombre}
                                    </p>
                                    {vacacion.formato_subido_at && (
                                        <p className="text-xs text-muted-foreground">
                                            Subido el{' '}
                                            {fechaHora(
                                                vacacion.formato_subido_at,
                                            )}
                                        </p>
                                    )}
                                    {vacacion.tiene_formato_firmado && (
                                        <p className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400">
                                            <PenLine className="size-3.5" />
                                            Firmado por {vacacion.firmante}
                                            {vacacion.firmado_at &&
                                                ` el ${fechaHora(vacacion.firmado_at)}`}
                                        </p>
                                    )}
                                    <div className="flex flex-wrap gap-2 pt-1">
                                        <a
                                            href={vacaciones.formato.descargar.url(
                                                vacacion.id,
                                            )}
                                        >
                                            <Button size="sm" variant="outline">
                                                <Download className="mr-1.5 size-4" />
                                                {vacacion.tiene_formato_firmado
                                                    ? 'Descargar firmado'
                                                    : 'Descargar'}
                                            </Button>
                                        </a>
                                        {vacacion.tiene_formato_firmado && (
                                            <a
                                                href={vacaciones.formato.descargar.url(
                                                    vacacion.id,
                                                    { query: { original: 1 } },
                                                )}
                                            >
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                >
                                                    Original
                                                </Button>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <p className="rounded-lg border border-dashed p-4 text-center text-sm text-muted-foreground">
                                    {esColaborador
                                        ? 'Sube tu formato de vacaciones en Excel.'
                                        : 'El colaborador todavía no sube su formato.'}
                                </p>
                            )}

                            {acciones.subir_formato && (
                                <SubirExcel
                                    url={vacaciones.formato.subir.url(
                                        vacacion.id,
                                    )}
                                    campo="formato"
                                    texto={
                                        vacacion.tiene_formato
                                            ? 'Subir otro formato'
                                            : 'Subir mi formato'
                                    }
                                    variante={
                                        vacacion.tiene_formato
                                            ? 'outline'
                                            : 'default'
                                    }
                                />
                            )}

                            {acciones.revisar && (
                                <div className="space-y-3 border-t pt-4">
                                    <p className="text-sm font-medium">
                                        Revisar y firmar
                                    </p>
                                    <Button
                                        className="w-full"
                                        onClick={aprobarConFirma}
                                        disabled={firmando}
                                    >
                                        <PenLine className="mr-2 size-4" />
                                        {firmando
                                            ? 'Firmando…'
                                            : 'Aprobar con mi firma'}
                                    </Button>
                                    {errorFirma && (
                                        <p className="flex items-start gap-1.5 text-xs text-red-600">
                                            <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                                            {errorFirma}
                                        </p>
                                    )}
                                    <SubirExcel
                                        url={vacaciones.aprobar.url(
                                            vacacion.id,
                                        )}
                                        campo="firmado"
                                        texto="Subir formato firmado"
                                        variante="outline"
                                        aceptar=".xlsx"
                                    />
                                    <Button
                                        variant="ghost"
                                        className="w-full text-amber-700 hover:text-amber-800 dark:text-amber-400"
                                        onClick={() => setObservando(true)}
                                    >
                                        <MessageSquareWarning className="mr-2 size-4" />
                                        Devolver con observación
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <MotivoDialog
                open={observando}
                onOpenChange={setObservando}
                url={vacaciones.observar.url(vacacion.id)}
                titulo="Devolver el formato"
                descripcion="El colaborador recibe tu observación y vuelve a subir su formato."
                etiqueta="Observación"
                placeholder="Falta tu firma, las fechas no coinciden…"
                textoBoton="Devolver"
            />
            <MotivoDialog
                open={anulando}
                onOpenChange={setAnulando}
                url={vacaciones.anular.url(vacacion.id)}
                titulo={`Anular las vacaciones ${vacacion.codigo}`}
                descripcion="El colaborador recibe un aviso de la anulación."
                etiqueta="Motivo"
                placeholder="El colaborador desistió…"
                textoBoton="Anular"
                destructivo
            />
            {acciones.editar && (
                <EditarFechasDialog
                    open={editando}
                    onOpenChange={setEditando}
                    vacacion={vacacion}
                />
            )}
        </>
    );
}

VacacionesShow.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Vacaciones', href: vacaciones.index() },
    ],
};
