// resources/js/pages/auth/ForcePasswordChange.tsx

import { Form, Head, usePage } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { AlertTriangle } from 'lucide-react';

interface SharedProps {
    [key: string]: unknown;
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        };
    };
}

export default function ForcePasswordChange() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user;

    return (
        <>
            <Head title="Cambio de contraseña obligatorio" />

            {/* Info del usuario */}
            <div className="mb-4 rounded-md border border-white/10 bg-white/5 p-3 text-sm">
                <p className="font-medium text-white">{user.name}</p>
                <p className="text-xs text-white/50">{user.email}</p>
            </div>

            {/* Alerta */}
            <div className="mb-5 flex items-start gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                <span>
                    Por seguridad, debes establecer una nueva contraseña antes de continuar.
                </span>
            </div>

            <Form
                action="/password/force-change"   // ✅ Ruta directa
                method="post"
                resetOnSuccess={['password', 'password_confirmation']}
                className="flex flex-col gap-5 w-full"
            >
                {({ processing, errors }) => (
                    <div className="grid gap-4">
                        {/* Nueva contraseña */}
                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="text-white/80 text-sm">
                                Nueva contraseña
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="new-password"
                                placeholder="Mínimo 8 caracteres"
                                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20 h-10"
                            />
                            <InputError message={errors.password} />
                        </div>

                        {/* Confirmar contraseña */}
                        <div className="grid gap-1.5">
                            <Label htmlFor="password_confirmation" className="text-white/80 text-sm">
                                Confirmar nueva contraseña
                            </Label>
                            <PasswordInput
                                id="password_confirmation"
                                name="password_confirmation"
                                required
                                tabIndex={2}
                                autoComplete="new-password"
                                placeholder="Repite la contraseña"
                                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20 h-10"
                            />
                            <InputError message={errors.password_confirmation} />
                        </div>

                        {/* Botón */}
                        <Button
                            type="submit"
                            className="mt-2 w-full bg-[#00A3E0] hover:bg-[#0088b8] text-white shadow-lg shadow-[#00A3E0]/30 h-10"
                            tabIndex={3}
                            disabled={processing}
                        >
                            {processing && <Spinner />}
                            Cambiar contraseña y continuar
                        </Button>
                    </div>
                )}
            </Form>
        </>
    );
}

ForcePasswordChange.layout = {
    title: 'Cambio de contraseña obligatorio',
    description: 'Establece una nueva contraseña para acceder al sistema',
};