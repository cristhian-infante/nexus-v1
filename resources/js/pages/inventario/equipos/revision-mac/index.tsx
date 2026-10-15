// resources/js/pages/inventario/equipos/revision-mac/index.tsx
// Equipos con la MAC incompleta o repetida entre equipos, y su corrección en la misma fila.
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, Save } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePermissionGuard } from '@/hooks/use-permission-guard';
import { dashboard } from '@/routes';
import inventario from '@/routes/inventario';
import { formatearMac } from '../components/formulario/EquipoNetworkInfo';

type CampoMac = 'mac_wifi' | 'mac_ethernet';

interface ProblemaMac {
    campo: CampoMac;
    tipo: 'incompleta' | 'duplicada';
    con: string[];
}

interface EquipoConProblemaMac {
    id: number;
    etiqueta: string;
    estado: string;
    tipo_activo: string | null;
    modelo: string | null;
    mac_wifi: string | null;
    mac_ethernet: string | null;
    problemas: ProblemaMac[];
}

const ETIQUETAS_CAMPO: Record<CampoMac, string> = {
    mac_wifi: 'MAC WiFi',
    mac_ethernet: 'MAC Ethernet',
};

function textoProblema(problema: ProblemaMac): string {
    if (problema.tipo === 'incompleta') {
        return 'Incompleta: no tiene 12 caracteres hexadecimales';
    }

    return `Repetida en ${problema.con.join(', ')}`;
}

function CampoMacEditable({
    etiqueta,
    campo,
    valor,
    onChange,
    problemas,
    error,
}: {
    etiqueta: string;
    campo: CampoMac;
    valor: string;
    onChange: (valor: string) => void;
    problemas: ProblemaMac[];
    error?: string;
}) {
    const id = `${campo}-${etiqueta}`;
    const conProblema = problemas.length > 0;

    return (
        <div className="space-y-1.5">
            <Label htmlFor={id}>{ETIQUETAS_CAMPO[campo]}</Label>
            <Input
                id={id}
                value={valor}
                onChange={(e) => onChange(formatearMac(e.target.value))}
                placeholder="AA:BB:CC:DD:EE:FF"
                maxLength={17}
                className={`font-mono ${error || conProblema ? 'border-amber-400' : ''} ${error ? 'border-red-500' : ''}`}
            />
            {problemas.map((problema) => (
                <p
                    key={problema.tipo}
                    className="flex items-start gap-1 text-xs text-amber-700 dark:text-amber-400"
                >
                    <AlertTriangle className="mt-0.5 size-3 shrink-0" />
                    {textoProblema(problema)}
                </p>
            ))}
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}

function FilaEquipo({ equipo }: { equipo: EquipoConProblemaMac }) {
    const { data, setData, patch, processing, errors, isDirty } = useForm({
        mac_wifi: equipo.mac_wifi ?? '',
        mac_ethernet: equipo.mac_ethernet ?? '',
    });

    const guardar = (e: React.FormEvent) => {
        e.preventDefault();
        patch(inventario.equipos.mac.update.url(equipo.etiqueta), {
            preserveScroll: true,
        });
    };

    const problemasDe = (campo: CampoMac) =>
        equipo.problemas.filter((p) => p.campo === campo);

    return (
        <Card className="p-4">
            <form
                onSubmit={guardar}
                className="grid gap-4 lg:grid-cols-[minmax(0,14rem)_1fr_1fr_auto] lg:items-start"
            >
                <div className="space-y-1">
                    <Link
                        href={inventario.equipos.show(equipo.etiqueta)}
                        className="font-mono font-semibold hover:underline"
                    >
                        {equipo.etiqueta}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                        {[equipo.tipo_activo, equipo.modelo]
                            .filter(Boolean)
                            .join(' · ') || 'Sin tipo ni modelo'}
                    </p>
                    <Badge variant="outline" className="text-[10px]">
                        {equipo.estado}
                    </Badge>
                </div>

                <CampoMacEditable
                    etiqueta={equipo.etiqueta}
                    campo="mac_wifi"
                    valor={data.mac_wifi}
                    onChange={(valor) => setData('mac_wifi', valor)}
                    problemas={problemasDe('mac_wifi')}
                    error={errors.mac_wifi}
                />
                <CampoMacEditable
                    etiqueta={equipo.etiqueta}
                    campo="mac_ethernet"
                    valor={data.mac_ethernet}
                    onChange={(valor) => setData('mac_ethernet', valor)}
                    problemas={problemasDe('mac_ethernet')}
                    error={errors.mac_ethernet}
                />

                <Button
                    type="submit"
                    disabled={processing || !isDirty}
                    className="lg:mt-6"
                >
                    <Save className="mr-1.5 size-4" />
                    {processing ? 'Guardando…' : 'Guardar'}
                </Button>
            </form>
        </Card>
    );
}

export default function RevisionMac({
    equipos,
}: {
    equipos: EquipoConProblemaMac[];
}) {
    usePermissionGuard();

    return (
        <>
            <Head title="Revisión de MAC" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold">Revisión de MAC</h1>
                    <p className="text-muted-foreground">
                        Equipos con la MAC incompleta o repetida en otro equipo.
                        Al guardar una corrección, el equipo sale de la lista.
                    </p>
                </div>

                {equipos.length === 0 ? (
                    <Card className="flex flex-col items-center gap-2 p-10 text-center">
                        <CheckCircle2 className="size-10 text-emerald-500" />
                        <p className="font-semibold">
                            Todas las MAC están correctas
                        </p>
                        <p className="text-sm text-muted-foreground">
                            No hay MAC incompletas ni repetidas entre equipos.
                        </p>
                        <Link href={inventario.equipos.index()}>
                            <Button variant="outline" className="mt-2">
                                Volver a equipos
                            </Button>
                        </Link>
                    </Card>
                ) : (
                    <>
                        <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                            {equipos.length === 1
                                ? '1 equipo por corregir'
                                : `${equipos.length} equipos por corregir`}
                        </p>
                        <div className="space-y-3">
                            {equipos.map((equipo) => (
                                <FilaEquipo
                                    key={`${equipo.id}-${equipo.mac_wifi}-${equipo.mac_ethernet}`}
                                    equipo={equipo}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

RevisionMac.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Inventario', href: '#' },
        { title: 'Equipos', href: inventario.equipos.index() },
        { title: 'Revisión de MAC', href: inventario.equipos.revisionMac() },
    ],
};
