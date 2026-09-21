// resources/js/components/inventario/equipos/EquipoRemoteAccess.tsx
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface EquipoRemoteAccessProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: any;
    isEditMode?: boolean;
}

export function EquipoRemoteAccess({
    formData,
    setFormData,
    errors
}: EquipoRemoteAccessProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Acceso Remoto y VPN</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SearchableSelect
                        label="VPN"
                        value={formData.vpn || ''}
                        onValueChange={(value) => setFormData({ ...formData, vpn: value })}
                        options={[
                            { id: 'Wireguard', nombre: 'Wireguard' },
                            { id: 'Otro', nombre: 'Otro' }
                        ]}
                        placeholder="Seleccionar VPN..."
                    />

                    <SearchableSelect
                        label="Tipo de Acceso Remoto"
                        value={formData.tipo_acceso_remoto || ''}
                        onValueChange={(value) => setFormData({ ...formData, tipo_acceso_remoto: value })}
                        options={[
                            { id: 'Anydesk', nombre: 'AnyDesk' },
                            { id: 'Rustdesk', nombre: 'RustDesk' },
                            { id: 'Teamviewer', nombre: 'TeamViewer' },
                            { id: 'Otro', nombre: 'Otro' }
                        ]}
                        placeholder="Seleccionar tipo..."
                    />
                </div>

                <div>
                    <Label htmlFor="codigo_acceso_remoto">Código de Acceso Remoto</Label>
                    <Input
                        id="codigo_acceso_remoto"
                        value={formData.codigo_acceso_remoto || ''}
                        onChange={(e) => setFormData({ ...formData, codigo_acceso_remoto: e.target.value })}
                        placeholder="Ingrese el código de acceso remoto"
                    />
                </div>
            </CardContent>
        </Card>
    );
}