// resources/js/pages/seguridad/usuarios/components/Dialogs/PersonaSection.tsx

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { User } from 'lucide-react';
import { SelectOption } from '../../types';

interface Props {
    data: {
        tipo_documento: string;
        numero_documento: string;
        nombres: string;
        apellidos: string;
        empresa_id: string;
        sede_id: string;
        cargo_id: string;
        departamento: string;
        ciudad: string;
        pais: string;
    };
    setData: (key: string, value: any) => void;
    errors: Record<string, string>;
    empresas: SelectOption[];
    sedes: SelectOption[];
    cargos: SelectOption[];
}

export function PersonaSection({ data, setData, errors, empresas, sedes, cargos }: Props) {
    return (
        <section className="border-t pt-5">
            <div className="flex items-center gap-2 mb-4">
                <User className="size-4 text-muted-foreground" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Datos de la persona
                </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="tipo_documento">Tipo documento</Label>
                    <Input
                        id="tipo_documento"
                        value={data.tipo_documento}
                        onChange={(e) => setData('tipo_documento', e.target.value)}
                        placeholder="DNI, CE, PAS"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="numero_documento">N° documento</Label>
                    <Input
                        id="numero_documento"
                        value={data.numero_documento}
                        onChange={(e) => setData('numero_documento', e.target.value)}
                    />
                    {errors.numero_documento && (
                        <p className="text-sm text-red-500">{errors.numero_documento}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="nombres" className="required">
                        Nombres
                    </Label>
                    <Input
                        id="nombres"
                        value={data.nombres}
                        onChange={(e) => setData('nombres', e.target.value)}
                        required
                    />
                    {errors.nombres && <p className="text-sm text-red-500">{errors.nombres}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="apellidos">Apellidos</Label>
                    <Input
                        id="apellidos"
                        value={data.apellidos}
                        onChange={(e) => setData('apellidos', e.target.value)}
                    />
                </div>

                <SearchableSelect
                    id="empresa_id"
                    label="Empresa"
                    value={data.empresa_id}
                    onValueChange={(v) => setData('empresa_id', v)}
                    options={empresas}
                    placeholder="Seleccione empresa..."
                    searchPlaceholder="Buscar empresa..."
                    emptyMessage="No hay empresas disponibles"
                />

                <SearchableSelect
                    id="sede_id"
                    label="Sede"
                    value={data.sede_id}
                    onValueChange={(v) => setData('sede_id', v)}
                    options={sedes}
                    placeholder="Seleccione sede..."
                    searchPlaceholder="Buscar sede..."
                    emptyMessage="No hay sedes disponibles"
                />

                <SearchableSelect
                    id="cargo_id"
                    label="Cargo"
                    value={data.cargo_id}
                    onValueChange={(v) => setData('cargo_id', v)}
                    options={cargos}
                    placeholder="Seleccione cargo..."
                    searchPlaceholder="Buscar cargo..."
                    emptyMessage="No hay cargos disponibles"
                />

                <div className="space-y-2">
                    <Label htmlFor="departamento">Departamento</Label>
                    <Input
                        id="departamento"
                        value={data.departamento}
                        onChange={(e) => setData('departamento', e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="ciudad">Ciudad</Label>
                    <Input
                        id="ciudad"
                        value={data.ciudad}
                        onChange={(e) => setData('ciudad', e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="pais">País</Label>
                    <Input
                        id="pais"
                        value={data.pais}
                        onChange={(e) => setData('pais', e.target.value)}
                    />
                </div>
            </div>
        </section>
    );
}