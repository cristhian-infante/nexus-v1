// resources/js/pages/soporte/tickets/components/AsignarMenu.tsx
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Check, ChevronDown, UserMinus, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import tickets from '@/routes/soporte/tickets';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from '@/components/ui/command';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import type { Auth } from '@/types/auth';
import { cn } from '@/lib/utils';
import type { Tecnico } from '../types';
import { AvatarPersona } from './badges';

type Props = {
    ticketId: number;
    asignadoId: number | null;
    asignado: string | null;
    tecnicos: Tecnico[];
    /** boton: cabecera del detalle; celda: columna "Responsable" de la bandeja */
    variante?: 'boton' | 'celda';
};

/** Menú para asignar el ticket a un técnico (buscable), asignárselo uno mismo o quitar el responsable. */
export function AsignarMenu({
    ticketId,
    asignadoId,
    asignado,
    tecnicos,
    variante = 'boton',
}: Props) {
    const [abierto, setAbierto] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const yo = usePage<{ auth: Auth }>().props.auth.user.id;
    const soyTecnico = tecnicos.some((t) => t.id === yo);

    const asignar = (tecnicoId: number | null) => {
        setAbierto(false);
        if (tecnicoId === asignadoId) return;

        router.post(
            tickets.asignar(ticketId).url,
            { asignado_id: tecnicoId },
            {
                preserveScroll: true,
                preserveState: true,
                onStart: () => setEnviando(true),
                onFinish: () => setEnviando(false),
                onError: (errores) => {
                    const mensaje = Object.values(errores)[0];
                    if (mensaje) toast.error(mensaje);
                },
            },
        );
    };

    const disparador =
        variante === 'celda' ? (
            <button
                type="button"
                disabled={enviando}
                className={cn(
                    'group inline-flex max-w-[13rem] items-center gap-2 rounded-md px-1.5 py-1 text-left text-sm transition hover:bg-muted',
                    !asignado &&
                        'border border-dashed text-xs text-muted-foreground hover:border-primary/50 hover:text-primary',
                )}
                onClick={(e) => e.stopPropagation()}
            >
                {asignado ? (
                    <>
                        <AvatarPersona
                            nombre={asignado}
                            tono="ti"
                            className="size-7"
                        />
                        <span className="truncate">{asignado}</span>
                    </>
                ) : (
                    <>
                        <UserPlus className="size-3.5" />
                        Asignar
                    </>
                )}
                <ChevronDown className="size-3.5 shrink-0 opacity-0 transition group-hover:opacity-60" />
            </button>
        ) : (
            <Button
                variant={asignado ? 'outline' : 'default'}
                disabled={enviando}
                className="w-full shadow-sm md:w-auto"
            >
                <UserPlus className="mr-1.5 h-4 w-4" />
                {asignado ? 'Reasignar' : 'Asignar'}
                <ChevronDown className="ml-1 h-3.5 w-3.5 opacity-70" />
            </Button>
        );

    return (
        <Popover open={abierto} onOpenChange={setAbierto}>
            <PopoverTrigger asChild>{disparador}</PopoverTrigger>
            <PopoverContent
                className="w-72 p-0"
                align={variante === 'celda' ? 'start' : 'end'}
            >
                <Command>
                    <CommandInput placeholder="Buscar técnico…" />
                    <CommandList>
                        <CommandEmpty>Ningún técnico coincide.</CommandEmpty>
                        {(soyTecnico || asignado) && (
                            <>
                                <CommandGroup>
                                    {soyTecnico && asignadoId !== yo && (
                                        <CommandItem
                                            value="__yo asignarme a mi"
                                            onSelect={() => asignar(yo)}
                                        >
                                            <UserPlus className="size-4 text-primary" />
                                            Asignarme a mí
                                        </CommandItem>
                                    )}
                                    {asignado && (
                                        <CommandItem
                                            value="__quitar quitar asignacion"
                                            onSelect={() => asignar(null)}
                                        >
                                            <UserMinus className="size-4 text-muted-foreground" />
                                            Quitar asignación
                                        </CommandItem>
                                    )}
                                </CommandGroup>
                                <CommandSeparator />
                            </>
                        )}
                        <CommandGroup heading="Técnicos de TI">
                            {tecnicos.map((t) => (
                                <CommandItem
                                    key={t.id}
                                    value={t.name}
                                    onSelect={() => asignar(t.id)}
                                >
                                    <AvatarPersona
                                        nombre={t.name}
                                        tono="ti"
                                        className="size-6"
                                    />
                                    <span className="flex-1 truncate">
                                        {t.name}
                                    </span>
                                    {t.id === asignadoId && (
                                        <Check className="size-4 text-primary" />
                                    )}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
