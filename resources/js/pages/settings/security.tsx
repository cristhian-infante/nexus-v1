// resources/js/pages/settings/security.tsx

import { Form, Head } from '@inertiajs/react';
import { useRef } from 'react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/input-error';
import type { Props as ManageTwoFactorProps } from '@/components/manage-two-factor';
import ManageTwoFactor from '@/components/manage-two-factor';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Info, Lock } from 'lucide-react';
import { edit } from '@/routes/security';
import { usePermissions } from '@/hooks/use-permissions';

type Props = {
    passwordRules: string;
} & ManageTwoFactorProps;

export default function Security(props: Props) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { can } = usePermissions();

    // ✅ Verificaciones de permisos
    const puedeCambiarPassword = can('settings.password.editar');
    const puedeGestionar2FA = can('settings.twofactor.gestionar');

    return (
        <>
            <Head title="Seguridad" />

            {/* ============================================ */}
            {/* CAMBIAR CONTRASEÑA                           */}
            {/* ============================================ */}
            <section className="space-y-5">
                <div>
                    <h3 className="text-base font-semibold">Contraseña</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Usa una contraseña larga y aleatoria para mantener tu cuenta segura.
                    </p>
                </div>

                {puedeCambiarPassword ? (
                    <Form
                        {...SecurityController.update.form()}
                        options={{ preserveScroll: true }}
                        resetOnError={['password', 'password_confirmation', 'current_password']}
                        resetOnSuccess
                        onError={(errors) => {
                            if (errors.password) passwordInput.current?.focus();
                            if (errors.current_password) currentPasswordInput.current?.focus();
                        }}
                        className="space-y-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                                    <div className="grid gap-2">
                                        <Label htmlFor="current_password">Contraseña actual</Label>
                                        <PasswordInput
                                            id="current_password"
                                            ref={currentPasswordInput}
                                            name="current_password"
                                            autoComplete="current-password"
                                        />
                                        <InputError message={errors.current_password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password">Nueva contraseña</Label>
                                        <PasswordInput
                                            id="password"
                                            ref={passwordInput}
                                            name="password"
                                            autoComplete="new-password"
                                            passwordrules={props.passwordRules}
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password_confirmation">Confirmar contraseña</Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            autoComplete="new-password"
                                            passwordrules={props.passwordRules}
                                        />
                                        <InputError message={errors.password_confirmation} />
                                    </div>
                                </div>

                                <div className="flex justify-end pt-1">
                                    <Button disabled={processing} className="min-w-32">
                                        {processing ? 'Guardando...' : 'Guardar cambios'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                ) : (
                    <ReadOnlyNotice message="No tienes permiso para cambiar tu contraseña. Contacta a un administrador si necesitas actualizarla." />
                )}
            </section>

            <Separator />

            {/* ============================================ */}
            {/* AUTENTICACIÓN EN DOS PASOS                   */}
            {/* ============================================ */}
            <section className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-base font-semibold">
                            Autenticación en dos pasos
                        </h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                            Añade una capa extra de seguridad a tu cuenta.
                        </p>
                    </div>
                    {!puedeGestionar2FA && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                            <Lock className="size-3.5" />
                            Solo lectura
                        </div>
                    )}
                </div>

                {puedeGestionar2FA ? (
                    <ManageTwoFactor
                        canManageTwoFactor={props.canManageTwoFactor}
                        requiresConfirmation={props.requiresConfirmation}
                        twoFactorEnabled={props.twoFactorEnabled}
                    />
                ) : (
                    <ReadOnlyNotice message="No tienes permiso para gestionar la autenticación en dos pasos. Contacta a un administrador." />
                )}
            </section>
        </>
    );
}

/* -------------------------------------------------------------------------- */
/* Aviso de solo lectura                                                      */
/* -------------------------------------------------------------------------- */

function ReadOnlyNotice({ message }: { message: string }) {
    return (
        <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/50 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/30">
            <Info className="size-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div className="text-amber-800 dark:text-amber-300">
                <p className="font-medium">Solo lectura</p>
                <p className="text-xs mt-0.5">{message}</p>
            </div>
        </div>
    );
}

Security.layout = {
    breadcrumbs: [{ title: 'Seguridad', href: edit() }],
};