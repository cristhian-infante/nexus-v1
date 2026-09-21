// resources/js/pages/settings/profile.tsx

import { Form, Head, Link, usePage } from '@inertiajs/react';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
    Briefcase,
    Building2,
    MapPin,
    Lock,
    Info,
} from 'lucide-react';
import { edit } from '@/routes/profile';
import type { Auth } from '@/types';
import { usePermissions } from '@/hooks/use-permissions';

type PageProps = { auth: Auth };

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;
    const { can } = usePermissions();
    const persona = auth.user.persona;

    // ✅ Permisos
    const puedeEditarPerfil = can('settings.profile.editar');
    const puedeEliminarCuenta = can('settings.cuenta.eliminar');

    const initials = auth.user.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <>
            <Head title="Perfil" />

            {/* ============================================ */}
            {/* IDENTIDAD DEL USUARIO                        */}
            {/* ============================================ */}
            <div className="flex items-start gap-5">
                <Avatar className="size-20 shrink-0 ring-2 ring-primary/20">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                        {initials}
                    </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold">
                            {persona
                                ? `${persona.nombres} ${persona.apellidos ?? ''}`.trim()
                                : auth.user.name}
                        </h2>

                        <Badge variant="secondary" className="font-normal">
                            Usuario
                        </Badge>

                        {auth.user.estado && (
                            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                                <span className="size-1.5 rounded-full bg-emerald-500" />
                                Cuenta activa
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {auth.user.email}
                    </p>

                    {persona && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
                            {persona.cargo && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Briefcase className="size-3.5" />
                                    {persona.cargo}
                                </span>
                            )}
                            {persona.empresa && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Building2 className="size-3.5" />
                                    {persona.empresa}
                                </span>
                            )}
                            {persona.sede && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="size-3.5" />
                                    {persona.sede}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <Separator />

            {/* ============================================ */}
            {/* CUENTA                                       */}
            {/* ============================================ */}
            <section className="space-y-5">
                <div>
                    <h3 className="text-base font-semibold">Cuenta</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Tu nombre de usuario y el correo con el que inicias sesión.
                    </p>
                </div>

                {/* ✅ Aviso cuando NO tiene permiso */}
                {!puedeEditarPerfil && (
                    <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/50 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/30">
                        <Info className="size-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                        <div className="text-amber-800 dark:text-amber-300">
                            <p className="font-medium">Solo lectura</p>
                            <p className="text-xs mt-0.5">
                                No tienes permiso para modificar tus datos. Contacta a un administrador si necesitas cambiar algo.
                            </p>
                        </div>
                    </div>
                )}

                <Form
                    {...ProfileController.update.form()}
                    options={{ preserveScroll: true }}
                    className="space-y-5"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                                {/* Nombre de usuario */}
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Nombre de usuario</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={auth.user.name}
                                        required
                                        autoComplete="name"
                                        disabled={!puedeEditarPerfil}
                                        className={
                                            !puedeEditarPerfil
                                                ? 'cursor-not-allowed bg-muted/50 text-muted-foreground'
                                                : ''
                                        }
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                {/* Correo electrónico */}
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Correo electrónico</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        defaultValue={auth.user.email}
                                        required
                                        autoComplete="username"
                                        disabled={!puedeEditarPerfil}
                                        className={
                                            !puedeEditarPerfil
                                                ? 'cursor-not-allowed bg-muted/50 text-muted-foreground'
                                                : ''
                                        }
                                    />
                                    <InputError message={errors.email} />
                                </div>
                            </div>

                            {/* Verificación de correo */}
                            {mustVerifyEmail && auth.user.email_verified_at === null && (
                                <div className="rounded-md border border-amber-200 bg-amber-50/50 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/30">
                                    <p className="text-amber-800 dark:text-amber-300">
                                        Tu correo aún no está verificado.{' '}
                                        <Link
                                            href="/email/verification-notification"
                                            method="post"
                                            as="button"
                                            className="font-medium underline underline-offset-2"
                                        >
                                            Reenviar
                                        </Link>
                                    </p>
                                    {status === 'verification-link-sent' && (
                                        <p className="mt-2 font-medium text-emerald-600">
                                            Se ha enviado un nuevo enlace a tu correo.
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* ✅ Botón de guardar solo si puede editar */}
                            {puedeEditarPerfil && (
                                <div className="flex justify-end pt-1">
                                    <Button disabled={processing} className="min-w-32">
                                        {processing ? 'Guardando...' : 'Guardar cambios'}
                                    </Button>
                                </div>
                            )}
                        </>
                    )}
                </Form>
            </section>

            {/* ============================================ */}
            {/* FICHA CORPORATIVA                            */}
            {/* ============================================ */}
            {persona && (
                <>
                    <Separator />

                    <section className="space-y-5">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h3 className="text-base font-semibold">
                                    Ficha corporativa
                                </h3>
                                <p className="mt-0.5 text-sm text-muted-foreground">
                                    Datos de tu registro en la empresa.
                                </p>
                            </div>
                            <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                                <Lock className="size-3.5" />
                                Solo lectura
                            </div>
                        </div>

                        <div className="rounded-lg border bg-muted/30 p-5">
                            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                                <DataRow
                                    label="Nombre completo"
                                    value={`${persona.apellidos ?? ''}, ${persona.nombres}`.trim().replace(/^,\s*/, '')}
                                />
                                <DataRow
                                    label="Documento"
                                    value={
                                        persona.numero_documento
                                            ? `${persona.tipo_documento ?? ''} ${persona.numero_documento}`.trim()
                                            : '—'
                                    }
                                />
                                <DataRow
                                    label="Correo vinculado"
                                    value={persona.correo ?? '—'}
                                />
                                <DataRow label="Cargo" value={persona.cargo ?? '—'} />
                                <DataRow label="Empresa" value={persona.empresa ?? '—'} />
                                <DataRow label="Sede" value={persona.sede ?? '—'} />
                                <DataRow
                                    label="Ubicación"
                                    value={
                                        [persona.ciudad, persona.departamento, persona.pais]
                                            .filter(Boolean)
                                            .join(', ') || '—'
                                    }
                                    className="sm:col-span-2 lg:col-span-3"
                                />
                            </dl>
                        </div>
                    </section>
                </>
            )}

            {/* ============================================ */}
            {/* ZONA PELIGROSA — solo si puede eliminar      */}
            {/* ============================================ */}
            {puedeEliminarCuenta && (
                <>
                    <Separator />

                    <section className="space-y-5">
                        <div>
                            <h3 className="text-base font-semibold text-destructive">
                                Zona peligrosa
                            </h3>
                            <p className="mt-0.5 text-sm text-muted-foreground">
                                Acciones irreversibles sobre tu cuenta.
                            </p>
                        </div>

                        <DeleteUser />
                    </section>
                </>
            )}
        </>
    );
}

/* -------------------------------------------------------------------------- */
/* Helper                                                                     */
/* -------------------------------------------------------------------------- */

function DataRow({
    label,
    value,
    className,
}: {
    label: string;
    value: string;
    className?: string;
}) {
    return (
        <div className={className}>
            <dt className="text-xs font-medium text-muted-foreground">
                {label}
            </dt>
            <dd className="mt-0.5 text-sm font-medium">
                {value || '—'}
            </dd>
        </div>
    );
}

Profile.layout = {
    breadcrumbs: [{ title: 'Perfil', href: edit() }],
};