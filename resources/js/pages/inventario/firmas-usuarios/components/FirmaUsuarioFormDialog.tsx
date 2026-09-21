import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Loader2, UserCheck } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import inventario from '@/routes/inventario';
import { FirmaUsuario } from '../types';
import { FirmaCanvas } from './FirmaCanvas';
import { BuscadorUsuario, UsuarioSeleccionado } from './BuscadorUsuario';

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    firma?: FirmaUsuario | null;
    onSuccess?: () => void;
}

export default function FirmaUsuarioFormDialog({
    open,
    onOpenChange,
    firma = null,
    onSuccess,
}: Props) {
    const esEdicion = !!firma;

    // ─────────────────────────────────────────────
    //  ESTADO
    // ─────────────────────────────────────────────
    const [usuarioSeleccionado, setUsuarioSeleccionado] =
        useState<UsuarioSeleccionado | null>(null);
    const [nombreMostrar, setNombreMostrar] = useState('');
    const [cargo, setCargo] = useState('');
    const [emailContacto, setEmailContacto] = useState('');
    const [notas, setNotas] = useState('');
    const [activo, setActivo] = useState(true);
    const [firmaBase64, setFirmaBase64] = useState<string | null>(null);

    const [procesando, setProcesando] = useState(false);
    const [errores, setErrores] = useState<Record<string, string>>({});

    // ─────────────────────────────────────────────
    //  RESET AL ABRIR
    // ─────────────────────────────────────────────
    useEffect(() => {
        if (!open) return;

        if (firma) {
            setUsuarioSeleccionado({
                id: firma.user_id,
                name: firma.user?.name ?? firma.nombre_mostrar,
                email: firma.user?.email ?? firma.email_contacto ?? '',
                numero_documento: null,
                nombres: null,
                apellidos: null,
            });
            setNombreMostrar(firma.nombre_mostrar);
            setCargo(firma.cargo ?? '');
            setEmailContacto(firma.email_contacto ?? '');
            setNotas(firma.notas ?? '');
            setActivo(firma.activo);
            setFirmaBase64(null);
        } else {
            setUsuarioSeleccionado(null);
            setNombreMostrar('');
            setCargo('');
            setEmailContacto('');
            setNotas('');
            setActivo(true);
            setFirmaBase64(null);
        }
        setErrores({});
        setProcesando(false);
    }, [open, firma]);

    // ─────────────────────────────────────────────
    //  HANDLER USUARIO
    // ─────────────────────────────────────────────
    const handleUsuarioSeleccionado = (usuario: UsuarioSeleccionado | null) => {
        setUsuarioSeleccionado(usuario);

        if (usuario && !esEdicion) {
            setNombreMostrar(usuario.name.toUpperCase());
            setEmailContacto(usuario.email);
        }

        if (usuario && errores.user_id) {
            setErrores((prev) => {
                const next = { ...prev };
                delete next.user_id;
                return next;
            });
        }
    };

    // ─────────────────────────────────────────────
    //  SUBMIT
    // ─────────────────────────────────────────────
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('🚀 handleSubmit disparado');

        // Validaciones
        if (!usuarioSeleccionado) {
            console.log('❌ No hay usuario');
            setErrores({ user_id: 'Debes seleccionar un usuario.' });
            return;
        }
        if (!nombreMostrar.trim()) {
            console.log('❌ No hay nombre');
            setErrores({ nombre_mostrar: 'El nombre a mostrar es obligatorio.' });
            return;
        }
        if (!esEdicion && !firmaBase64) {
            console.log('❌ No hay firma', { esEdicion, firmaBase64 });
            setErrores({ firma_base64: 'Debes dibujar la firma.' });
            return;
        }

        console.log('✅ Pasó validaciones, enviando...');
        setProcesando(true);
        setErrores({});

        const payload: any = {
            user_id: usuarioSeleccionado.id,
            nombre_mostrar: nombreMostrar.trim(),
            cargo: cargo.trim() || null,
            email_contacto: emailContacto.trim() || null,
            notas: notas.trim() || null,
            activo,
        };

        if (firmaBase64) {
            payload.firma_base64 = firmaBase64;
        }

        const opciones = {
            preserveScroll: true,
            onSuccess: () => {
                onOpenChange(false);
                onSuccess?.();
            },
            onError: (errors: Record<string, string>) => {
                console.error('❌ Errores del backend:', errors);
                setErrores(errors);
                setProcesando(false);
            },
            onFinish: () => setProcesando(false),
        };

        if (esEdicion && firma) {
            router.put(
                inventario.firmasUsuarios.update(firma.id).url,
                payload,
                opciones
            );
        } else {
            router.post(
                inventario.firmasUsuarios.store().url,
                payload,
                opciones
            );
        }
    };

    // ─────────────────────────────────────────────
    //  RENDER
    // ─────────────────────────────────────────────
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] p-0 gap-0 flex flex-col">
                <DialogHeader className="px-6 pt-6 pb-4 border-b flex-shrink-0">
                    <DialogTitle className="flex items-center gap-2">
                        <UserCheck className="h-5 w-5 text-primary" />
                        {esEdicion ? 'Editar firma' : 'Nueva firma de usuario'}
                    </DialogTitle>
                    <DialogDescription>
                        {esEdicion
                            ? 'Modifica los datos. La firma solo se actualiza si dibujas una nueva.'
                            : 'Asocia una firma dibujada a un usuario de TI.'}
                    </DialogDescription>
                </DialogHeader>

                {/* ✅ FORM con ID — el botón del footer lo referencia con form="firma-form" */}
                <form
                    id="firma-form"
                    onSubmit={handleSubmit}
                    className="flex-1 overflow-y-auto px-6 py-4 space-y-4"
                >
                    {/* Usuario */}
                    <div className="space-y-2">
                        <Label className="required">Usuario</Label>
                        {esEdicion ? (
                            <Input
                                value={firma?.user?.name ?? ''}
                                disabled
                                className="bg-muted"
                            />
                        ) : (
                            <BuscadorUsuario
                                value={usuarioSeleccionado}
                                onChange={handleUsuarioSeleccionado}
                                disabled={procesando}
                                error={errores.user_id}
                            />
                        )}
                        {errores.user_id && (
                            <p className="text-sm text-destructive">{errores.user_id}</p>
                        )}
                    </div>

                    {/* Nombre a mostrar */}
                    <div className="space-y-2">
                        <Label htmlFor="nombre" className="required">
                            Nombre a mostrar
                        </Label>
                        <Input
                            id="nombre"
                            value={nombreMostrar}
                            onChange={(e) => setNombreMostrar(e.target.value)}
                            placeholder="Ej: LUIS VELASQUEZ BELLO"
                            disabled={procesando}
                        />
                        {errores.nombre_mostrar && (
                            <p className="text-sm text-destructive">
                                {errores.nombre_mostrar}
                            </p>
                        )}
                    </div>

                    {/* Cargo y correo */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="cargo">Cargo</Label>
                            <Input
                                id="cargo"
                                value={cargo}
                                onChange={(e) => setCargo(e.target.value)}
                                placeholder="Ej: Jefe de TI"
                                disabled={procesando}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Correo de contacto</Label>
                            <Input
                                id="email"
                                type="email"
                                value={emailContacto}
                                onChange={(e) => setEmailContacto(e.target.value)}
                                placeholder="correo@empresa.com"
                                disabled={procesando}
                            />
                            {errores.email_contacto && (
                                <p className="text-sm text-destructive">
                                    {errores.email_contacto}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Notas */}
                    <div className="space-y-2">
                        <Label htmlFor="notas">Notas</Label>
                        <Textarea
                            id="notas"
                            value={notas}
                            onChange={(e) => setNotas(e.target.value)}
                            placeholder="Observaciones adicionales..."
                            rows={2}
                            disabled={procesando}
                        />
                    </div>

                    {/* Firma actual (solo en edición) */}
                    {esEdicion && firma?.url && !firmaBase64 && (
                        <div className="space-y-2">
                            <Label>Firma actual</Label>
                            <div className="rounded-lg border bg-white p-4">
                                <img
                                    src={firma.url}
                                    alt="Firma actual"
                                    className="max-h-32 mx-auto object-contain"
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Si no dibujas una nueva, se conserva esta firma.
                            </p>
                        </div>
                    )}

                    {/* Canvas */}
                    <div className="space-y-2">
                        <Label className={!esEdicion ? 'required' : ''}>
                            {esEdicion ? 'Nueva firma (opcional)' : 'Firma'}
                        </Label>
                        <FirmaCanvas value={null} onChange={setFirmaBase64} />
                        {errores.firma_base64 && (
                            <p className="text-sm text-destructive">
                                {errores.firma_base64}
                            </p>
                        )}
                    </div>

                    {/* Activo */}
                    <div className="flex items-center gap-2 rounded-lg border p-3">
                        <Checkbox
                            id="activo"
                            checked={activo}
                            onCheckedChange={(v) => setActivo(v === true)}
                            disabled={procesando}
                        />
                        <Label
                            htmlFor="activo"
                            className="text-sm cursor-pointer"
                        >
                            Activo (disponible para usar en actas)
                        </Label>
                    </div>
                </form>

                {/* ✅ FOOTER — el botón submit referencia el form con form="firma-form" */}
                <div className="flex-shrink-0 px-6 py-4 border-t bg-background flex justify-end gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={procesando}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        form="firma-form"
                        disabled={procesando}
                    >
                        {procesando && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        {esEdicion ? 'Guardar cambios' : 'Registrar firma'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}