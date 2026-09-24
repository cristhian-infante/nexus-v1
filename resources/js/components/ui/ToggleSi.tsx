import { Switch } from '@/components/ui/switch';

interface ToggleSiProps {
    value: boolean | undefined;
    disabled?: boolean;
}

export default function ToggleSi({ value, disabled = true }: ToggleSiProps) {
    const isActive = value ?? false;

    return (
        <div className="flex items-center gap-2">
            {/* Antes decía siempre "Sí" (en gris cuando era falso) y se leía como afirmativo */}
            <span className={`w-5 text-[13px] font-bold ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {isActive ? 'Sí' : 'No'}
            </span>

            {/* El Switch con los colores exactos de la imagen */}
            <Switch
                checked={isActive}
                disabled={disabled}
                className={`
                    data-[state=checked]:bg-[#a3c6f0] 
                    data-[state=unchecked]:bg-gray-300
                    ${disabled ? 'opacity-100 cursor-default' : 'cursor-pointer'}
                    transition-colors duration-300
                    [&>span]:shadow-[0_1px_2px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.05)]
                    [&>span]:bg-white
                `}
            />
        </div>
    );
}