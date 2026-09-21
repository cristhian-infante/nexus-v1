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
//import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Iniciar Sesión" />

            <Form
                action={store.url()}
                method="post"
                resetOnSuccess={['password']}
                className="flex flex-col gap-5 w-full"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            {/* Email */}
                            <div className="grid gap-1.5">
                                <Label htmlFor="email" className="text-white/80 text-sm">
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
                                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20 h-10"
                                />

                            </div>

                            {/* Password */}
                            <div className="grid gap-1.5">
                                <Label htmlFor="password" className="text-white/80 text-sm">
                                    Contraseña
                                </Label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Tu contraseña"
                                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00A3E0] focus:ring-[#00A3E0]/20 h-10"
                                />

                            </div>

                            {/* Remember me */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        className="border-white/20 data-[state=checked]:bg-[#00A3E0] data-[state=checked]:border-[#00A3E0]"
                                    />
                                    <Label htmlFor="remember" className="text-sm text-white/60">
                                        Recordarme
                                    </Label>
                                </div>

                                {/* {canResetPassword && (
                                    <TextLink
                                        href={request()}
                                        className="text-sm text-white/40 hover:text-[#00A3E0] transition-colors"
                                        tabIndex={5}
                                    >
                                        ¿Olvidaste tu contraseña?
                                    </TextLink>
                                )} */}
                            </div>
                            <InputError message={errors.email} />
                            <InputError message={errors.password} />
                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="mt-2 w-full bg-[#00A3E0] hover:bg-[#0088b8] text-white shadow-lg shadow-[#00A3E0]/30 h-10"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Iniciar Sesión
                            </Button>
                        </div>

                        {/* Separator */}
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/10" />
                            </div>
                        </div>

                        {/* Sign up link */}
                        {/* <div className="text-center text-sm text-white/40">
                            ¿No tienes una cuenta?{' '}
                            <TextLink
                                href={register()}
                                tabIndex={5}
                                className="text-[#00A3E0] hover:text-[#00D4FF] font-medium"
                            >
                                Regístrate
                            </TextLink>
                        </div> */}

                        {/* Status message */}
                        {status && (
                            <div className="text-center text-sm font-medium text-green-400">
                                {status}
                            </div>
                        )}
                    </>
                )}
            </Form>
        </>
    );
}

Login.layout = {
    title: 'Iniciar sesión en tu cuenta',
    description: 'Ingresa tu correo y contraseña para acceder al sistema',
};