// resources/js/pages/inventario/equipos/components/formulario/EquipoRemoteAccess.tsx
import { Check, MonitorSmartphone } from 'lucide-react';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { HERRAMIENTAS_REMOTAS, type AccesoRemoto } from '../../types';

interface EquipoRemoteAccessProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: Record<string, string>;
    isEditMode?: boolean;
}

/**
 * VPN y herramientas de soporte remoto. Se pueden marcar varias (AnyDesk, RustDesk…):
 * cada una que se marque pide su propio código.
 */
export function EquipoRemoteAccess({ formData, setFormData, errors = {} }: EquipoRemoteAccessProps) {
    const accesos: AccesoRemoto[] = formData.accesos_remotos ?? [];
    const elegida = (herramienta: string) => accesos.some((a) => a.herramienta === herramienta);

    const guardar = (nuevos: AccesoRemoto[]) => setFormData({ ...formData, accesos_remotos: nuevos });

    const alternar = (herramienta: string) =>
        guardar(
            elegida(herramienta)
                ? accesos.filter((a) => a.herramienta !== herramienta)
                : // Se mantiene el orden de la lista de herramientas
                  Object.keys(HERRAMIENTAS_REMOTAS)
                      .filter((h) => h === herramienta || elegida(h))
                      .map((h) => accesos.find((a) => a.herramienta === h) ?? { herramienta: h, codigo: '' }),
        );

    const cambiarCodigo = (herramienta: string, codigo: string) =>
        guardar(accesos.map((a) => (a.herramienta === herramienta ? { ...a, codigo } : a)));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Acceso Remoto y VPN</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
                <SearchableSelect
                    label="VPN"
                    value={formData.vpn || ''}
                    onValueChange={(value) => setFormData({ ...formData, vpn: value })}
                    options={[
                        { id: 'Wireguard', nombre: 'Wireguard' },
                        { id: 'Otro', nombre: 'Otro' },
                    ]}
                    placeholder="Seleccionar VPN..."
                />

                <div className="space-y-2">
                    <Label>Herramientas de acceso remoto</Label>
                    <p className="text-xs text-muted-foreground">Marca todas las que tenga instaladas; cada una pide su código.</p>
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(HERRAMIENTAS_REMOTAS).map(([valor, nombre]) => {
                            const activa = elegida(valor);
                            return (
                                <button
                                    key={valor}
                                    type="button"
                                    aria-pressed={activa}
                                    onClick={() => alternar(valor)}
                                    className={cn(
                                        'flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors',
                                        activa
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground',
                                    )}
                                >
                                    {activa ? <Check className="size-3.5" /> : <MonitorSmartphone className="size-3.5" />}
                                    {nombre}
                                </button>
                            );
                        })}
                    </div>
                    {errors.accesos_remotos && <p className="text-xs text-red-500">{errors.accesos_remotos}</p>}
                </div>

                {accesos.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {accesos.map((acceso, i) => {
                            const error = errors[`accesos_remotos.${i}.codigo`] ?? errors[`accesos_remotos.${i}.herramienta`];
                            return (
                                <div key={acceso.herramienta} className="space-y-1.5">
                                    <Label htmlFor={`codigo_${acceso.herramienta}`} className="required">
                                        Código de {HERRAMIENTAS_REMOTAS[acceso.herramienta] ?? acceso.herramienta}
                                    </Label>
                                    <Input
                                        id={`codigo_${acceso.herramienta}`}
                                        value={acceso.codigo}
                                        onChange={(e) => cambiarCodigo(acceso.herramienta, e.target.value)}
                                        placeholder={acceso.herramienta === 'Otro' ? 'Herramienta y código' : 'Ej: 123 456 789'}
                                        maxLength={255}
                                        className={cn('font-mono', error && 'border-red-500')}
                                    />
                                    {error && <p className="text-xs text-red-500">{error}</p>}
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
