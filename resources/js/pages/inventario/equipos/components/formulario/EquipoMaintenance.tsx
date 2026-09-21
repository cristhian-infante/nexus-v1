// resources/js/components/inventario/equipos/EquipoMaintenance.tsx
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface EquipoMaintenanceProps {
    formData: any;
    setFormData: (data: any) => void;
    errors?: any;
    isEditMode?: boolean;
}

export function EquipoMaintenance({
    formData,
    setFormData,
    errors
}: EquipoMaintenanceProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Mantenimiento y Observaciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="ultimo_mantenimiento">Último Mantenimiento</Label>
                    <Input
                        id="ultimo_mantenimiento"
                        type="date"
                        value={formData.ultimo_mantenimiento || ''}
                        onChange={(e) => setFormData({ ...formData, ultimo_mantenimiento: e.target.value })}
                    />
                </div>

                <div>
                    <Label htmlFor="notas_condicion">Notas y Condición</Label>
                    <Textarea
                        id="notas_condicion"
                        value={formData.notas_condicion || ''}
                        onChange={(e) => setFormData({ ...formData, notas_condicion: e.target.value })}
                        placeholder="Ingrese notas adicionales sobre el estado o condición del equipo"
                        rows={4}
                    />
                </div>
            </CardContent>
        </Card>
    );
}