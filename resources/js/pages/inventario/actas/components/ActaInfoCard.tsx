// resources/js/pages/inventario/actas/components/ActaInfoCard.tsx
import { Card } from '@/components/ui/card';
import { Monitor, User } from 'lucide-react';
import { Acta } from '../types/types';

interface Props {
    acta: Acta;
}

export function ActaInfoCard({ acta }: Props) {
    const snapshot = acta.snapshot_datos;
    if (!snapshot) return null;

    const { equipo, persona, empresa, sede } = snapshot;

    // ─── Equipo: soporta objeto anidado o string plano ────────
    const eq = equipo as any;
    const tipo = eq?.tipo_activo?.nombre ?? eq?.tipo ?? null;
    const fabricante = eq?.fabricante?.nombre ?? eq?.fabricante ?? null;
    const modelo = eq?.modelo?.nombre ?? eq?.modelo ?? null;
    const sistemaOperativo =
        eq?.sistema_operativo?.nombre_mostrar ?? eq?.sistema_operativo ?? null;
    const antivirus = eq?.antivirus?.nombre ?? eq?.antivirus ?? null;
    const marcaModelo = [fabricante, modelo].filter(Boolean).join(' ');

    // Almacenamiento combinado (SSD o HDD)
    const almacenamiento = eq?.ssd_gb
        ? `${eq.ssd_gb} GB SSD`
        : eq?.disco_duro_gb
          ? `${eq.disco_duro_gb} GB`
          : null;

    // ─── Persona ──────────────────────────────────────────────
    const pe = persona as any;
    const cargo = pe?.cargo?.nombre ?? pe?.cargo ?? null;
    const ubicacion = [pe?.ciudad, pe?.departamento, pe?.pais]
        .filter(Boolean)
        .join(', ');

    return (
        <div className="space-y-3">
            {/* ─── EQUIPO ──────────────────────────────────────── */}
            <Card className="overflow-hidden">
                <div className="flex items-center gap-2.5 px-4 py-2.5 border-b">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">Detalle del equipo</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 px-4">
                    <Row label="Etiqueta" value={equipo?.etiqueta} mono />
                    <Row label="Tipo" value={tipo} />
                    <Row label="Marca / Modelo" value={marcaModelo} />
                    <Row label="Número de serie" value={equipo?.numero_serie} mono />
                    <Row label="Color" value={equipo?.color} />
                    {sistemaOperativo && (
                        <Row label="Sistema operativo" value={sistemaOperativo} />
                    )}
                    {antivirus && <Row label="Antivirus" value={antivirus} />}
                    {eq?.cpu && <Row label="Procesador" value={eq.cpu} />}
                    {eq?.ram_gb && <Row label="RAM" value={`${eq.ram_gb} GB`} />}
                    {almacenamiento && (
                        <Row label="Almacenamiento" value={almacenamiento} />
                    )}
                    {eq?.gpu && <Row label="GPU" value={eq.gpu} />}
                </div>
            </Card>

            {/* ─── BENEFICIARIO ────────────────────────────────── */}
            <Card className="overflow-hidden">
                <div className="flex items-center gap-2.5 px-4 py-2.5 border-b">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold">Beneficiario y sede</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 px-4">
                    <Row
                        label="Nombre completo"
                        value={[persona?.nombres, persona?.apellidos]
                            .filter(Boolean)
                            .join(' ')}
                    />
                    <Row label="Documento" value={persona?.numero_documento} mono />
                    <Row label="Correo" value={persona?.correo} />
                    <Row label="Cargo" value={cargo} />
                    {ubicacion && <Row label="Ubicación" value={ubicacion} />}
                    <Row
                        label="Empresa"
                        value={
                            empresa?.razon_social
                                ? `${empresa.razon_social}${
                                      empresa.ruc ? ` · RUC ${empresa.ruc}` : ''
                                  }`
                                : null
                        }
                    />
                    <Row label="Sede" value={sede?.nombre ?? 'No asignada'} />
                </div>
            </Card>
        </div>
    );
}

// ─── Row compacto ───────────────────────────────────────────

interface RowProps {
    label: string;
    value?: string | null;
    mono?: boolean;
}

function Row({ label, value, mono }: RowProps) {
    return (
        <div className="flex items-center justify-between gap-3 py-2 border-b text-xs last:border-0">
            <span className="text-muted-foreground shrink-0">{label}</span>
            <span
                className={`text-right font-medium truncate ${
                    mono ? 'font-mono' : ''
                }`}
            >
                {value || '—'}
            </span>
        </div>
    );
}