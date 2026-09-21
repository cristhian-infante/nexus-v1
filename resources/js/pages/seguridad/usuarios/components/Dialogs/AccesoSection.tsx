// resources/js/pages/seguridad/usuarios/components/Dialogs/AccesoSection.tsx

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Lock } from 'lucide-react';

interface Props {
    data: {
        name: string;
        email: string;
        password: string;
        password_confirmation: string;
        estado: boolean;
        must_change_password: boolean;   // ✅ NUEVO
    };
    setData: (key: string, value: any) => void;
    errors: Record<string, string>;
    isEditing: boolean;
}

export function AccesoSection({ data, setData, errors, isEditing }: Props) {
    return (
        <section>
            <div className="flex items-center gap-2 mb-4">
                <Lock className="size-4 text-muted-foreground" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Datos de acceso
                </h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                    <Label htmlFor="name" className="required">
                        Nombre de usuario
                    </Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Ej: admin.osf"
                        required
                        autoFocus={!isEditing}
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
                </div>

                <div className="col-span-2 space-y-2">
                    <Label htmlFor="email" className="required">
                        Correo electrónico
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="usuario@empresa.com"
                        required
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className={isEditing ? '' : 'required'}>
                        Contraseña {isEditing && <span className="text-muted-foreground">(opcional)</span>}
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder={isEditing ? 'Dejar vacío para no cambiar' : ''}
                        required={!isEditing}
                    />
                    {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password_confirmation" className={isEditing ? '' : 'required'}>
                        Confirmar contraseña
                    </Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required={!isEditing}
                    />
                    {errors.password_confirmation && (
                        <p className="text-sm text-red-500">{errors.password_confirmation}</p>
                    )}
                </div>

                {/* ✅ Estado del usuario */}
                <div className="col-span-2 flex items-center gap-2">
                    <Checkbox
                        id="estado"
                        checked={data.estado}
                        onCheckedChange={(v) => setData('estado', !!v)}
                    />
                    <Label htmlFor="estado" className="cursor-pointer select-none">
                        Usuario activo
                    </Label>
                </div>

                {/* ✅ NUEVO: Debe cambiar contraseña */}
                <div className="col-span-2 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/50 p-3">
                    <Checkbox
                        id="must_change_password"
                        checked={data.must_change_password}
                        onCheckedChange={(v) => setData('must_change_password', !!v)}
                        className="mt-0.5"
                    />
                    <div className="flex-1">
                        <Label
                            htmlFor="must_change_password"
                            className="cursor-pointer select-none font-medium"
                        >
                            Debe cambiar la contraseña al iniciar sesión
                        </Label>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            Al primer inicio de sesión, se le pedirá al usuario que establezca una nueva contraseña.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}