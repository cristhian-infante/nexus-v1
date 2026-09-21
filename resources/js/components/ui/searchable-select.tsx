// resources/js/components/ui/searchable-select.tsx
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from './input';
import { Label } from './label';

interface SearchableSelectProps {
    value: string | number;
    onValueChange: (value: string) => void;
    options?: any[];
    placeholder?: string;
    searchPlaceholder?: string;
    disabled?: boolean;
    className?: string;
    label?: string;
    error?: string | string[];
    required?: boolean;
    id?: string;
    emptyMessage?: string;
    getDisplayName?: (option: any) => string;
}

export function SearchableSelect({
    value,
    onValueChange,
    options = [],
    placeholder = 'Seleccionar...',
    searchPlaceholder = 'Buscar...',
    disabled = false,
    className = '',
    label,
    error,
    required = false,
    id,
    emptyMessage = 'No hay opciones disponibles',
    getDisplayName,
}: SearchableSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    // Función para obtener el nombre a mostrar
    const getDisplayNameInternal = (option: any) => {
        if (!option) return '';
        if (getDisplayName) return getDisplayName(option);
        // Si no hay función personalizada, intentar con varios campos
        return option.nombre || option.razon_social || option.name || '';
    };

    // Asegurar que options sea un array
    const safeOptions = Array.isArray(options) ? options : [];

    // Filtrar opciones
    const filteredOptions = safeOptions.filter(option => {
        if (!option) return false;
        const displayName = getDisplayNameInternal(option);
        return displayName.toLowerCase().includes(search.toLowerCase());
    });

    // Obtener la opción seleccionada
    const selectedOption = safeOptions.find(opt => {
        if (!opt) return false;
        return String(opt.id) === String(value);
    });

    const selectedDisplayName = selectedOption ? getDisplayNameInternal(selectedOption) : '';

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
                        prev < filteredOptions.length - 1 ? prev + 1 : prev
                    );
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    setHighlightedIndex(prev => (prev > 0 ? prev - 1 : -1));
                    break;
                case 'Enter':
                    e.preventDefault();
                    if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
                        const option = filteredOptions[highlightedIndex];
                        if (option) {
                            onValueChange(String(option.id));
                            setIsOpen(false);
                            setSearch('');
                            setHighlightedIndex(-1);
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
    }, [isOpen, filteredOptions, highlightedIndex, onValueChange]);

    // Scroll al elemento resaltado
    useEffect(() => {
        if (highlightedIndex >= 0 && listRef.current) {
            const item = listRef.current.children[highlightedIndex] as HTMLElement;
            if (item) {
                item.scrollIntoView({ block: 'nearest' });
            }
        }
    }, [highlightedIndex]);

    const handleSelect = (optionId: string) => {
        onValueChange(optionId);
        setIsOpen(false);
        setSearch('');
        setHighlightedIndex(-1);
        if (inputRef.current) {
            inputRef.current.blur();
        }
    };

    const clearSelection = (e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange('');
        setSearch('');
        setHighlightedIndex(-1);
        if (inputRef.current) {
            inputRef.current.focus();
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
        <div className="space-y-2" ref={containerRef}>
            {label && (
                <Label htmlFor={id} className={required ? 'required' : ''}>
                    {label}
                </Label>
            )}
            <div className="relative">
                {/* Select trigger */}
                <div
                    className={cn(
                        'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background cursor-pointer',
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
                        'flex-1 truncate',
                        !selectedOption && 'text-muted-foreground'
                    )}>
                        {selectedDisplayName || placeholder}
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

                {/* Dropdown */}
                {isOpen && !disabled && (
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
                                    placeholder={searchPlaceholder}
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
                            {filteredOptions.length === 0 ? (
                                <div className="py-6 text-center text-sm text-muted-foreground">
                                    {search ? 'No se encontraron resultados' : emptyMessage}
                                </div>
                            ) : (
                                filteredOptions.map((option, index) => {
                                    const displayName = getDisplayNameInternal(option);
                                    const isSelected = String(option.id) === String(value);
                                    return (
                                        <div
                                            key={option.id}
                                            className={cn(
                                                'flex cursor-pointer items-center rounded-sm px-3 py-2 text-sm transition-colors',
                                                'hover:bg-accent hover:text-accent-foreground',
                                                isSelected && 'bg-accent text-accent-foreground font-medium',
                                                highlightedIndex === index && 'bg-accent/80'
                                            )}
                                            onClick={() => handleSelect(String(option.id))}
                                            onMouseEnter={() => setHighlightedIndex(index)}
                                            role="option"
                                            aria-selected={isSelected}
                                        >
                                            <span className="flex-1 truncate">{displayName}</span>
                                            {isSelected && (
                                                <span className="ml-auto text-primary">✓</span>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                )}
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}