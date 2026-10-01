// resources/js/pages/inventario/equipos/components/show/EspecificacionesTecnicas.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cpu, HardDrive, Server, Network, User, Monitor, Shield, Wifi, Laptop, AppWindow, KeyRound } from 'lucide-react';
import ToggleSi from '@/components/ui/ToggleSi';
import { Badge } from '@/components/ui/badge';
import { VigenciaBadge, formatFecha } from '@/pages/software/licencias/components/vigencia';
import { Equipo, LicenciaDeSoftware, textoAccesoRemoto } from '../../types';

interface EspecificacionesTecnicasProps {
    equipo: Equipo;
    licencias?: LicenciaDeSoftware[];
}

function InfoRow({ label, value, icon: Icon }: { label: string; value: React.ReactNode; icon?: any }) {
    return (
        <div className="flex items-start py-1.5 border-b border-border last:border-0">
            <div className="w-32 flex-shrink-0 flex items-center gap-1.5">
                {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                    {label}
                </span>
            </div>
            <div className="flex-1 text-xs text-foreground font-medium break-all">
                {value || <span className="text-muted-foreground">-</span>}
            </div>
        </div>
    );
}

export default function EspecificacionesTecnicas({ equipo, licencias = [] }: EspecificacionesTecnicasProps) {
    const modelo = equipo.modelo;
    const sistemaOperativo = equipo.sistema_operativo;
    const antivirus = equipo.antivirus;

    return (
        <Card className="shadow-sm border">
            <CardHeader className="pb-1.5 bg-muted/30 rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                    <Cpu className="h-4 w-4 text-primary" />
                    Especificaciones Técnicas
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
                    <div className="space-y-0.5">
                        <InfoRow label="CPU" value={modelo?.cpu || '-'} icon={Cpu} />
                        <InfoRow label="RAM" value={modelo?.ram_gb ? `${modelo.ram_gb} GB` : '-'} icon={Server} />
                        <InfoRow label="SSD" value={modelo?.ssd_gb ? `${modelo.ssd_gb} GB` : '-'} icon={HardDrive} />
                        <InfoRow label="DISCO DURO" value={modelo?.disco_duro_gb ? `${modelo.disco_duro_gb} GB` : '-'} icon={HardDrive} />
                        <InfoRow label="GPU" value={modelo?.gpu || '-'} icon={Monitor} />
                    </div>

                    <div className="space-y-0.5">
                        <InfoRow
                            label="SISTEMA OPERATIVO"
                            value={
                                sistemaOperativo ? (
                                    <span>
                                        {sistemaOperativo.nombre_mostrar ||
                                            `${sistemaOperativo.nombre}${sistemaOperativo.version ? ` ${sistemaOperativo.version}` : ''}`}
                                    </span>
                                ) : '-'
                            }
                            icon={Laptop}
                        />
                        <InfoRow
                            label="ANTIVIRUS"
                            value={
                                antivirus ? (
                                    <span>
                                        {antivirus.nombre}
                                        {antivirus.version && ` v${antivirus.version}`}
                                    </span>
                                ) : '-'
                            }
                            icon={Shield}
                        />
                        <InfoRow label="USUARIO PC" value={equipo.nombre_usuario_pc} icon={User} />
                        <InfoRow label="NOMBRE PC" value={equipo.nombre_pc} icon={Network} />
                        <InfoRow label="MAC WIFI" value={equipo.mac_wifi} icon={Wifi} />
                        <InfoRow label="MAC ETHERNET" value={equipo.mac_ethernet} icon={Network} />
                        <InfoRow label="IP" value={equipo.ip} icon={Network} />
                    </div>
                </div>

                <div className="mt-3 pt-2 border-t border-border">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="flex items-center justify-between bg-muted/40 px-4 py-2 rounded-md">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                OS Licenciado
                            </span>
                            <ToggleSi value={equipo.os_licenciado} />
                        </div>
                        <div className="flex items-center justify-between bg-muted/40 px-4 py-2 rounded-md">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                VPN
                            </span>
                            <span className="text-xs text-foreground font-medium">
                                {equipo.vpn || <span className="text-muted-foreground">-</span>}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 bg-muted/40 px-4 py-2 rounded-md">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                Acceso remoto
                            </span>
                            <span className="flex min-w-0 flex-col items-end text-xs text-foreground font-medium">
                                {equipo.accesos_remotos?.length
                                    ? equipo.accesos_remotos.map((a) => (
                                          <span key={a.herramienta} className="truncate font-mono" title={textoAccesoRemoto(a)}>
                                              {textoAccesoRemoto(a)}
                                          </span>
                                      ))
                                    : <span className="text-muted-foreground">-</span>}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-3 pt-2 border-t border-border">
                    <div className="flex items-center gap-1.5 mb-2">
                        <AppWindow className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                            Aplicaciones instaladas
                        </span>
                    </div>
                    {equipo.aplicaciones?.length ? (
                        <div className="flex flex-wrap gap-1.5">
                            {equipo.aplicaciones.map((app) => (
                                <Badge key={app.id} variant="secondary" className="font-normal">
                                    {app.nombre_mostrar || `${app.nombre}${app.version ? ` ${app.version}` : ''}`}
                                </Badge>
                            ))}
                        </div>
                    ) : (
                        <span className="text-xs text-muted-foreground">Sin aplicaciones registradas</span>
                    )}
                </div>

                {licencias.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-border">
                        <div className="flex items-center gap-1.5 mb-2">
                            <KeyRound className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                                Licencias en uso
                            </span>
                        </div>
                        <div className="space-y-1.5">
                            {licencias.map((l) => (
                                <div key={l.software} className="flex items-center justify-between gap-2 text-xs">
                                    <span className="truncate font-medium">{l.software}</span>
                                    {l.licencia ? (
                                        <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
                                            {l.licencia.tipo}
                                            {l.licencia.fecha_vencimiento && ` · vence ${formatFecha(l.licencia.fecha_vencimiento)}`}
                                            <VigenciaBadge vigencia={l.licencia.vigencia} className="text-[10px]" />
                                        </span>
                                    ) : (
                                        <Badge variant="outline" className="shrink-0 border-amber-300 bg-amber-50 text-[10px] text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                                            Sin licencia
                                        </Badge>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}