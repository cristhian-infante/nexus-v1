// resources/js/components/ui/searchable-color-select.tsx
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from './input';
import { Label } from './label';

interface SearchableColorSelectProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    error?: string;
    className?: string;
    placeholder?: string;
    label?: string;
    required?: boolean;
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
    { value: 'Amarillo', label: 'Amarillo', color: '#ffff00' },
    { value: 'Cian', label: 'Cian', color: '#00ffff' },
    { value: 'Magenta', label: 'Magenta', color: '#ff00ff' },
    { value: 'Turquesa', label: 'Turquesa', color: '#40e0d0' },
    { value: 'Lavanda', label: 'Lavanda', color: '#e6e6fa' },
    { value: 'Beige', label: 'Beige', color: '#f5f5dc' },
    { value: 'Caqui', label: 'Caqui', color: '#c3b091' },
    { value: 'Terracota', label: 'Terracota', color: '#e2725b' },
    { value: 'Burgundy', label: 'Burgundy', color: '#800020' },
];

export function SearchableColorSelect({
    value,
    onChange,
    disabled = false,
    error,
    className,
    placeholder = 'Buscar color...',
    label,
    required = false,
}: SearchableColorSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isCustom, setIsCustom] = useState(() => {
        return value && !COLORES_PREDEFINIDOS.some(c => c.value === value);
    });
    const [customColor, setCustomColor] = useState(() => {
        return value && !COLORES_PREDEFINIDOS.some(c => c.value === value) ? value : '';
    });

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    // Filtrar colores por búsqueda
    const filteredColors = COLORES_PREDEFINIDOS.filter(color =>
        color.label.toLowerCase().includes(search.toLowerCase())
    );

    // Obtener el color seleccionado
    const selectedOption = COLORES_PREDEFINIDOS.find(c => c.value === value);

    // Cerrar al hacer clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearch('');
                setHighlightedIndex(-1);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Manejar teclado
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;

            switch (e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    setHighlightedIndex(prev =>
                        prev < filteredColors.length - 1 ? prev + 1 : prev
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setHighlightedIndex(prev => (prev > 0 ? prev - 1 : -1));
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (highlightedIndex >= 0 && highlightedIndex < filteredColors.length) {
                        const color = filteredColors[highlightedIndex];
                        if (color) {
                            handleSelect(color.value);
                        }
                    }
                    break;
                case 'Escape':
                    setIsOpen(false);
                    setSearch('');
                    setHighlightedIndex(-1);
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, filteredColors, highlightedIndex]);

    const handleSelect = (colorValue: string) => {
        setIsCustom(false);
        setCustomColor('');
        onChange(colorValue);
        setIsOpen(false);
        setSearch('');
        setHighlightedIndex(-1);
    };

    const handleCustomColor = () => {
        setIsCustom(true);
        setCustomColor('');
        onChange('');
        setIsOpen(false);
        setSearch('');
        setHighlightedIndex(-1);
        // Enfocar el input de color personalizado después de un tick
        setTimeout(() => {
            const customInput = document.getElementById('custom-color-input');
            if (customInput) customInput.focus();
        }, 100);
    };

    const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setCustomColor(val);
        onChange(val);
    };

    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange('');
        setSearch('');
        setHighlightedIndex(-1);
        if (isCustom) {
            setCustomColor('');
            setIsCustom(false);
        }
    };

    const toggleOpen = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
            if (!isOpen) {
                setSearch('');
                setHighlightedIndex(-1);
            }
        }
    };

    return (
        <div className="space-y-1.5" ref={containerRef}>
            {label && (
                <Label className={cn('text-sm font-medium', required && 'required')}>
                    {label}
                </Label>
            )}
            <div className="relative">
                {isCustom ? (
                    // Input para color personalizado
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Input
                                id="custom-color-input"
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
                ) : (
                    // Select con búsqueda
                    <div
                        className={cn(
                            'flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer',
                            'hover:bg-accent/50 transition-colors',
                            disabled && 'cursor-not-allowed opacity-50 hover:bg-background',
                            error && 'border-red-500',
                            className
                        )}
                        onClick={toggleOpen}
                        role="combobox"
                        aria-expanded={isOpen}
                        aria-haspopup="listbox"
                        aria-disabled={disabled}
                    >
                        <span className={cn(
                            'flex-1 truncate flex items-center gap-2',
                            !selectedOption && 'text-muted-foreground'
                        )}>
                            {selectedOption ? (
                                <>
                                    <div
                                        className="w-4 h-4 rounded-full border border-border flex-shrink-0"
                                        style={{ backgroundColor: selectedOption.color }}
                                    />
                                    <span>{selectedOption.label}</span>
                                </>
                            ) : (
                                placeholder
                            )}
                        </span>
                        <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                            {selectedOption && (
                                <X
                                    className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer"
                                    onClick={clearSelection}
                                />
                            )}
                            {isOpen ? (
                                <ChevronUp className="h-4 w-4 text-muted-foreground" />
                            ) : (
                                <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            )}
                        </div>
                    </div>
                )}

                {/* Dropdown de colores */}
                {isOpen && !disabled && !isCustom && (
                    <div className="absolute z-50 w-full mt-1 rounded-md border bg-popover shadow-lg animate-in fade-in-0 zoom-in-95">
                        <div className="p-2 border-b">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    ref={inputRef}
                                    type="text"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setHighlightedIndex(-1);
                                    }}
                                    placeholder="Buscar color..."
                                    className="pl-8 h-8 text-sm"
                                    autoFocus
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>
                        </div>
                        <div
                            ref={listRef}
                            className="max-h-[200px] overflow-y-auto p-1"
                            role="listbox"
                        >
                            {filteredColors.length === 0 ? (
                                <div className="py-4 text-center text-sm text-muted-foreground">
                                    <p>No se encontraron colores</p>
                                    <button
                                        type="button"
                                        onClick={handleCustomColor}
                                        className="mt-2 text-primary hover:underline text-xs"
                                    >
                                        ✏️ Agregar color personalizado
                                    </button>
                                </div>
                            ) : (
                                <>
                                    {filteredColors.map((color, index) => {
                                        const isSelected = color.value === value;
                                        return (
                                            <div
                                                key={color.value}
                                                className={cn(
                                                    'flex cursor-pointer items-center rounded-sm px-3 py-2 text-sm transition-colors',
                                                    'hover:bg-accent hover:text-accent-foreground',
                                                    isSelected && 'bg-accent text-accent-foreground font-medium',
                                                    highlightedIndex === index && 'bg-accent/80'
                                                )}
                                                onClick={() => handleSelect(color.value)}
                                                onMouseEnter={() => setHighlightedIndex(index)}
                                                role="option"
                                                aria-selected={isSelected}
                                            >
                                                <div
                                                    className="w-4 h-4 rounded-full border border-border flex-shrink-0 mr-2"
                                                    style={{ backgroundColor: color.color }}
                                                />
                                                <span className="flex-1 truncate">{color.label}</span>
                                                {isSelected && (
                                                    <span className="ml-auto text-primary">✓</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                    <div
                                        className={cn(
                                            'flex cursor-pointer items-center rounded-sm px-3 py-2 text-sm transition-colors',
                                            'hover:bg-accent hover:text-accent-foreground border-t mt-1 pt-2'
                                        )}
                                        onClick={handleCustomColor}
                                    >
                                        <span className="text-muted-foreground">✏️ Otro color...</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}