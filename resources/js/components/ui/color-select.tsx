// resources/js/components/ui/color-select.tsx (versión mejorada)
import { useState } from 'react';
import { Input } from './input';
import { Label } from './label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { cn } from '@/lib/utils';

interface ColorSelectProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    error?: string;
    className?: string;
    placeholder?: string;
}

const COLORES_PREDEFINIDOS = [
    { value: 'Negro', label: 'Negro', color: '#1a1a1a' },
    { value: 'Blanco', label: 'Blanco', color: '#ffffff' },
    { value: 'Gris', label: 'Gris', color: '#808080' },
    { value: 'Plata', label: 'Plata', color: '#c0c0c0' },
    { value: 'Oro', label: 'Oro', color: '#ffd700' },
    { value: 'Rojo', label: 'Rojo', color: '#ff0000' },
    { value: 'Azul', label: 'Azul', color: '#0000ff' },
    { value: 'Verde', label: 'Verde', color: '#00ff00' },
    { value: 'Morado', label: 'Morado', color: '#800080' },
    { value: 'Naranja', label: 'Naranja', color: '#ff8c00' },
    { value: 'Rosa', label: 'Rosa', color: '#ff69b4' },
    { value: 'Marfil', label: 'Marfil', color: '#fffff0' },
    { value: 'Cobre', label: 'Cobre', color: '#b87333' },
    { value: 'Grafito', label: 'Grafito', color: '#2f2f2f' },
    { value: 'Azul Marino', label: 'Azul Marino', color: '#000080' },
    { value: 'Verde Oliva', label: 'Verde Oliva', color: '#556b2f' },
];

export function ColorSelect({
    value,
    onChange,
    disabled = false,
    error,
    className,
    placeholder = 'Seleccionar color...',
}: ColorSelectProps) {
    const [isCustom, setIsCustom] = useState(() => {
        return value && !COLORES_PREDEFINIDOS.some(c => c.value === value);
    });
    const [customColor, setCustomColor] = useState(() => {
        return value && !COLORES_PREDEFINIDOS.some(c => c.value === value) ? value : '';
    });

    const handleSelectChange = (selectedValue: string) => {
        if (selectedValue === 'otro') {
            setIsCustom(true);
            setCustomColor('');
            onChange('');
        } else {
            setIsCustom(false);
            setCustomColor('');
            onChange(selectedValue);
        }
    };

    const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setCustomColor(val);
        onChange(val);
    };

    // Obtener el color actual para la vista previa
    const getCurrentColor = () => {
        if (isCustom) return customColor;
        const found = COLORES_PREDEFINIDOS.find(c => c.value === value);
        return found?.color || '';
    };

    const currentColor = getCurrentColor();

    return (
        <div className="space-y-1.5">
            {isCustom ? (
                <div className="space-y-1.5">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Input
                                value={customColor}
                                onChange={handleCustomChange}
                                placeholder="Escribe el color..."
                                className={cn('h-9 pr-9', error && 'border-red-500')}
                                disabled={disabled}
                                autoFocus
                            />
                            {customColor && (
                                <div
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-border"
                                    style={{ backgroundColor: customColor.toLowerCase() }}
                                />
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                setIsCustom(false);
                                setCustomColor('');
                                onChange('');
                            }}
                            className="text-sm text-muted-foreground hover:text-foreground px-2"
                            disabled={disabled}
                        >
                            ✕
                        </button>
                    </div>
                    <p className="text-[10px] text-muted-foreground">
                        Escribe un color personalizado
                    </p>
                </div>
            ) : (
                <Select
                    value={value || ''}
                    onValueChange={handleSelectChange}
                    disabled={disabled}
                >
                    <SelectTrigger className={cn('h-9', error && 'border-red-500', className)}>
                        <SelectValue placeholder={placeholder}>
                            {value && (
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-4 h-4 rounded-full border border-border flex-shrink-0"
                                        style={{
                                            backgroundColor: COLORES_PREDEFINIDOS.find(c => c.value === value)?.color || 'transparent'
                                        }}
                                    />
                                    <span>{value}</span>
                                </div>
                            )}
                        </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        {COLORES_PREDEFINIDOS.map((color) => (
                            <SelectItem key={color.value} value={color.value}>
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-4 h-4 rounded-full border border-border flex-shrink-0"
                                        style={{ backgroundColor: color.color }}
                                    />
                                    <span>{color.label}</span>
                                </div>
                            </SelectItem>
                        ))}
                        <SelectItem value="otro" className="text-muted-foreground border-t pt-2">
                            ✏️ Otro color...
                        </SelectItem>
                    </SelectContent>
                </Select>
            )}
            {error && <p className="text-xs text-red-500">{error}</p>}
            {!error && value && !isCustom && (
                <div className="flex items-center gap-2">
                    <div
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: currentColor || 'transparent' }}
                    />
                    <span className="text-xs text-muted-foreground">{value}</span>
                </div>
            )}
        </div>
    );
}