// resources/js/pages/soporte/tickets/components/SelectCampo.tsx
import { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

const SIN_VALOR = 'ninguno';

type Props = {
    name: string;
    placeholder: string;
    opciones: { value: string; label: string }[];
    valorInicial?: string | null;
    /** Texto de la opción "vacía"; si se omite, el campo no se puede dejar vacío. */
    vacio?: string;
    onChange?: (valor: string) => void;
};

/** Select de shadcn que se envía en un <Form> de Inertia por un input oculto (vacío = null). */
export function SelectCampo({
    name,
    placeholder,
    opciones,
    valorInicial,
    vacio,
    onChange,
}: Props) {
    const [valor, setValor] = useState(valorInicial || SIN_VALOR);

    return (
        <>
            <input
                type="hidden"
                name={name}
                value={valor === SIN_VALOR ? '' : valor}
            />
            <Select
                value={valor}
                onValueChange={(v) => {
                    setValor(v);
                    onChange?.(v === SIN_VALOR ? '' : v);
                }}
            >
                <SelectTrigger id={name} className="w-full">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                    {vacio && (
                        <SelectItem value={SIN_VALOR}>{vacio}</SelectItem>
                    )}
                    {opciones.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                            {o.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </>
    );
}
