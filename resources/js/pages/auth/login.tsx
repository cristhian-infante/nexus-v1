import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
//import { register } from '@/routes';
import { store } from '@/routes/login';
import { redirect as microsoftRedirect } from '@/routes/auth/microsoft';
//import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    microsoftHabilitado: boolean;
    /** Formulario de contraseña: siempre si Microsoft está apagado; si no, solo en /login?local=1 */
    mostrarLoginLocal: boolean;
};

function LogoMicrosoft() {
    return (
        <svg viewBox="0 0 21 21" className="size-4" aria-hidden="true">
            <rect x="1" y="1" width="9" height="9" fill="#f25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
            <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
            <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
    );
}

export default function Login({
    status,
    microsoftHabilitado,
    mostrarLoginLocal,
}: Props) {
    return (
        <>
            <Head title="Iniciar Sesión" />

            <div className="flex w-full flex-col gap-6">
                {/* 1. BOTÓN DE MICROSOFT: la forma de entrar */}
                {microsoftHabilitado && (
                    <div className="flex w-full flex-col gap-4">
                        <a
                            href={microsoftRedirect.url()}
                            className="flex h-11 w-full items-center justify-center gap-3 rounded-md bg-white text-sm font-semibold text-[#1f1f1f] shadow-lg transition hover:bg-white/90"
                            data-test="login-microsoft"
                        >
                            <LogoMicrosoft />
                            Iniciar sesión con Microsoft
                        </a>
                    </div>
                )}

                {/* 2. SEPARADOR: solo si además se muestra el formulario (cuentas de emergencia) */}
                {microsoftHabilitado && mostrarLoginLocal && (
                    <div className="relative my-2">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="px-2 text-white/40">
                                Cuenta de emergencia
                            </span>
                        </div>
                    </div>
                )}

                {/* 3. FORMULARIO LOCAL: sin Microsoft, o en /login?local=1 para las cuentas de emergencia */}
                {mostrarLoginLocal && (
                    <Form
                        action={store.url()}
                        method="post"
                        resetOnSuccess={['password']}
                        className="flex w-full flex-col gap-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-4">
                                    {/* Email */}
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="email"
                                            className="text-sm text-white/80"
                                        >
                                            Correo electrónico
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="correo@ejemplo.com"
                                            className="h-10 border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="grid gap-1.5">
                                        <Label
                                            htmlFor="password"
                                            className="text-sm text-white/80"
                                        >
                                            Contraseña
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="Tu contraseña"
                                            className="h-10 border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20"
                                        />
                                    </div>

                                    {/* Remember me */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <Checkbox
                                                id="remember"
                                                name="remember"
                                                tabIndex={3}
                                                className="border-white/20 data-[state=checked]:border-[#00A3E0] data-[state=checked]:bg-[#00A3E0]"
                                            />
                                            <Label
                                                htmlFor="remember"
                                                className="text-sm text-white/60"
                                            >
                                                Recordarme
                                            </Label>
                                        </div>
                                    </div>

                                    <InputError message={errors.email} />
                                    <InputError message={errors.password} />

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        className="mt-2 h-10 w-full bg-[#00A3E0] text-white shadow-lg shadow-[#00A3E0]/30 hover:bg-[#0088b8]"
                                        tabIndex={4}
                                        disabled={processing}
                                        data-test="login-button"
                                    >
                                        {processing && <Spinner />}
                                        Iniciar Sesión
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                )}

                {/* Status message global */}
                {status && (
                    <div className="text-center text-sm font-medium text-green-400">
                        {status}
                    </div>
                )}
            </div>
        </>
    );
}

Login.layout = {
    title: 'Iniciar sesión en tu cuenta',
    description: 'Ingresa con tu cuenta corporativa de Microsoft',
};
