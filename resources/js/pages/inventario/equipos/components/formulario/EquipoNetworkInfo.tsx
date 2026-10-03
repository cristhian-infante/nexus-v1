// resources/js/components/inventario/equipos/EquipoNetworkInfo.tsx
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { MultiSelect } from '@/components/ui/multi-select';
import type { OpcionSoftware } from '../../types';

/** MAC al escribir o pegar: solo hexadecimales, en mayúsculas y de dos en dos (AA:BB:CC:DD:EE:FF). */
export const formatearMac = (valor: string) =>
    (valor.replace(/[^0-9a-f]/gi, '').toUpperCase().slice(0, 12).match(/.{1,2}/g) ?? []).join(':');

/**
 * IP al escribir: solo números y puntos; cada bloque llega hasta 3 dígitos y el cuarto dígito
 * abre el siguiente bloque solo (19216 → 192.16). Máximo 4 bloques.
 */
export function formatearIp(valor: string): string {
    const bloques: string[] = [''];
    for (const caracter of valor.replace(/[^0-9.]/g, '')) {
        const actual = bloques.length - 1;
        if (caracter === '.') {
            if (bloques[actual] !== '' && bloques.length < 4) bloques.push('');
        } else if (bloques[actual].length < 3) {
            bloques[actual] += caracter;
        } else if (bloques.length < 4) {
            bloques.push(caracter);
        }
    }
    return bloques.join('.');
}

interface EquipoNetworkInfoProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: any;
    sistemasOperativos: OpcionSoftware[];
    aplicaciones: OpcionSoftware[];
    isEditMode?: boolean;
}

const nombreSoftware = (option: OpcionSoftware) => option.nombre_completo || option.nombre || '';

export function EquipoNetworkInfo({
    formData,
    setFormData,
    errors,
    sistemasOperativos,
    aplicaciones,
}: EquipoNetworkInfoProps) {

    // Determinar si los campos deben estar deshabilitados
    // Los campos de usuario y PC se deshabilitan cuando el estado es DISPONIBLE
    const isDisabledUserAndPC = formData.estado === 'DISPONIBLE';
    const isDisabled = formData.estado === 'DISPONIBLE' || formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA';

    return (
        <Card>
            <CardHeader>
                <CardTitle>Información de Red y Sistema</CardTitle>
                {formData.estado === 'DISPONIBLE' && (
                    <p className="text-xs text-muted-foreground mt-1">
                        Los campos de usuario y PC están deshabilitados porque el equipo está en estado DISPONIBLE
                    </p>
                )}
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="ip">IP</Label>
                        <Input
                            id="ip"
                            value={formData.ip || ''}
                            onChange={(e) => setFormData({ ...formData, ip: formatearIp(e.target.value) })}
                            placeholder="192.168.1.10"
                            inputMode="decimal"
                            maxLength={15}
                            className={`font-mono ${errors?.ip ? 'border-red-500' : ''}`}
                            disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                        />
                        {errors?.ip && (
                            <p className="text-sm text-red-500 mt-1">{errors.ip}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="mac_wifi">MAC WiFi(<span className="text-red-500">*</span>)</Label>
                        <Input
                            id="mac_wifi"
                            value={formData.mac_wifi || ''}
                            onChange={(e) => setFormData({ ...formData, mac_wifi: formatearMac(e.target.value) })}
                            placeholder="AA:BB:CC:DD:EE:FF"
                            maxLength={17}
                            className={`font-mono ${errors?.mac_wifi ? 'border-red-500' : ''}`}
                            disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                        />
                        {errors?.mac_wifi && (
                            <p className="text-sm text-red-500 mt-1">{errors.mac_wifi}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="mac_ethernet">MAC Ethernet</Label>
                        <Input
                            id="mac_ethernet"
                            value={formData.mac_ethernet || ''}
                            onChange={(e) => setFormData({ ...formData, mac_ethernet: formatearMac(e.target.value) })}
                            placeholder="AA:BB:CC:DD:EE:FF"
                            maxLength={17}
                            className={`font-mono ${errors?.mac_ethernet ? 'border-red-500' : ''}`}
                            disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                        />
                        {errors?.mac_ethernet && (
                            <p className="text-sm text-red-500 mt-1">{errors.mac_ethernet}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="nombre_pc" className={isDisabledUserAndPC ? 'text-muted-foreground' : ''}>
                            Nombre del PC
                            {isDisabledUserAndPC && <span className="text-xs ml-2 text-muted-foreground">(deshabilitado)</span>}
                        </Label>
                        <Input
                            id="nombre_pc"
                            value={formData.nombre_pc || ''}
                            onChange={(e) => setFormData({ ...formData, nombre_pc: e.target.value })}
                            placeholder={isDisabledUserAndPC ? "Campo deshabilitado en estado DISPONIBLE" : "Ingrese el nombre del PC"}
                            disabled={isDisabledUserAndPC}
                            className={isDisabledUserAndPC ? 'bg-muted cursor-not-allowed' : ''}
                        />
                        {isDisabledUserAndPC && (
                            <p className="text-xs text-muted-foreground mt-1">
                                Este campo se habilita cuando el estado no es DISPONIBLE
                            </p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="nombre_usuario_pc" className={isDisabledUserAndPC ? 'text-muted-foreground' : ''}>
                            Usuario del PC
                            {isDisabledUserAndPC && <span className="text-xs ml-2 text-muted-foreground">(deshabilitado)</span>}
                        </Label>
                        <Input
                            id="nombre_usuario_pc"
                            value={formData.nombre_usuario_pc || ''}
                            onChange={(e) => setFormData({ ...formData, nombre_usuario_pc: e.target.value })}
                            placeholder={isDisabledUserAndPC ? "Campo deshabilitado en estado DISPONIBLE" : "Ingrese el usuario del PC"}
                            disabled={isDisabledUserAndPC}
                            className={isDisabledUserAndPC ? 'bg-muted cursor-not-allowed' : ''}
                        />
                        {isDisabledUserAndPC && (
                            <p className="text-xs text-muted-foreground mt-1">
                                Este campo se habilita cuando el estado no es DISPONIBLE
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="dominio">Dominio(<span className="text-red-500">*</span>)</Label>
                        <Input
                            id="dominio"
                            value={formData.dominio || ''}
                            onChange={(e) => setFormData({ ...formData, dominio: e.target.value })}
                            placeholder="Ingrese el dominio"
                            disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                        />
                        {errors?.dominio && (
                            <p className="text-sm text-red-500 mt-1">{errors.dominio}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <SearchableSelect
                            label="Sistema Operativo"
                            value={formData.sistema_operativo_id || ''}
                            onValueChange={(value) => setFormData({ ...formData, sistema_operativo_id: value })}
                            options={sistemasOperativos}
                            error={errors?.sistema_operativo_id}  // ← Esto YA muestra el error
                            placeholder="Seleccionar sistema operativo..."
                            getDisplayName={nombreSoftware}
                            disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                        />
                    </div>

                    {/* Al lado del sistema operativo; el antivirus se elige aquí, entre las aplicaciones */}
                    <div>
                        <Label>Aplicaciones instaladas</Label>
                        <MultiSelect
                            options={aplicaciones.map((a) => ({ value: String(a.id), label: a.es_antivirus ? `${nombreSoftware(a)} · antivirus` : nombreSoftware(a) }))}
                            value={formData.aplicaciones || []}
                            onChange={(value) => setFormData({ ...formData, aplicaciones: value })}
                            placeholder="Seleccionar aplicaciones..."
                            className="mt-2"
                        />
                        {errors?.aplicaciones || errors?.['aplicaciones.0'] ? (
                            <p className="text-sm text-red-500 mt-1">{errors.aplicaciones || errors['aplicaciones.0']}</p>
                        ) : (
                            <p className="mt-1 text-xs text-muted-foreground">Incluye aquí el antivirus del equipo.</p>
                        )}
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Switch
                        id="os_licenciado"
                        checked={formData.os_licenciado || false}
                        onCheckedChange={(checked) => setFormData({ ...formData, os_licenciado: checked })}
                        disabled={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA'}
                    />
                    <Label htmlFor="os_licenciado" className={formData.estado === 'INOPERATIVO' || formData.estado === 'BAJA' ? 'text-muted-foreground' : ''}>
                        Sistema Operativo Licenciado
                    </Label>
                </div>
                {errors?.os_licenciado && (
                    <p className="text-sm text-red-500 mt-1">{errors.os_licenciado}</p>
                )}
            </CardContent>
        </Card>
    );
}