// resources/js/pages/auth/confirm-password.tsx

import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Confirmar contraseña" />

            <Form {...store.form()} resetOnSuccess={['password']}>
                {({ processing, errors }) => (
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <Label
                                htmlFor="password"
                                className="text-white/80 text-sm"
                            >
                                Contraseña
                            </Label>

                            <PasswordInput
                                id="password"
                                name="password"
                                placeholder="Ingresa tu contraseña"
                                autoComplete="current-password"
                                autoFocus
                                // ✅ Sobrescribe los estilos para el tema oscuro
                                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20 h-10"
                            />

                            <InputError message={errors.password} />
                        </div>

                        <div className="flex items-center">
                            <Button
                                className="w-full bg-[#00A3E0] hover:bg-[#0088b8] text-white shadow-lg shadow-[#00A3E0]/30 h-10"
                                disabled={processing}
                                data-test="confirm-password-button"
                            >
                                {processing && <Spinner />}
                                Confirmar contraseña
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: 'Confirmar contraseña',
    description:
        'Esta es una zona segura de la aplicación. Por favor, confirma tu contraseña antes de continuar.',
};