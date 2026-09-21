// resources/js/components/ui/filters/FilterSelect.tsx
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X, Search, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface FilterSelectProps {
    value: string;
    onValueChange: (value: string) => void;
    options: any[];
    placeholder?: string;
    searchPlaceholder?: string;
    emptyMessage?: string;
    className?: string;
    id?: string;
    disabled?: boolean;
    autoClear?: boolean; // Nueva prop para auto-limpiar valores inválidos
    labelKey?: string; // Personalizar la clave del label
    valueKey?: string; // Personalizar la clave del valor
}

export function FilterSelect({
    value,
    onValueChange,
    options = [],
    placeholder = 'Todos',
    searchPlaceholder = 'Buscar...',
    emptyMessage = 'No se encontraron resultados',
    className = '',
    id,
    disabled = false,
    autoClear = true,
    labelKey,
    valueKey,
}: FilterSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
    const [isMounted, setIsMounted] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const instanceId = useRef(`filter-select-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`);
    const finalId = id || instanceId.current;

    // Funciones de utilidad con memoización
    const getOptionValue = useCallback((option: any) => {
        if (!option) return '';
        return String(
            valueKey
                ? option[valueKey]
                : (option.value ?? option.id ?? '')
        );
    }, [valueKey]);

    const getOptionLabel = useCallback((option: any) => {
        if (!option) return 'Sin nombre';

        if (labelKey) {
            return option[labelKey] || 'Sin nombre';
        }

        return option.label || option.nombre || option.razon_social || option.name || 'Sin nombre';
    }, [labelKey]);

    // Encontrar la opción seleccionada de forma segura
    const selectedOption = useMemo(() => {
        if (!value || options.length === 0) return null;
        return options.find(opt => getOptionValue(opt) === value) || null;
    }, [value, options, getOptionValue]);

    // Auto-limpiar valor inválido
    useEffect(() => {
        if (!autoClear || !value || options.length === 0) return;

        const exists = options.some(opt => getOptionValue(opt) === value);
        if (!exists) {
            onValueChange('');
        }
    }, [value, options, onValueChange, getOptionValue, autoClear]);

    // Filtrar opciones por búsqueda
    const filteredOptions = useMemo(() => {
        if (!search.trim()) return options;

        const searchLower = search.toLowerCase();
        return options.filter(opt =>
            getOptionLabel(opt).toLowerCase().includes(searchLower)
        );
    }, [options, search, getOptionLabel]);

    // Actualizar posición del dropdown
    const updateDropdownPosition = useCallback(() => {
        if (!containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const dropdownHeight = Math.min(300, filteredOptions.length * 40 + 60);
        const spaceBelow = viewportHeight - rect.bottom - 10;
        const spaceAbove = rect.top - 10;

        // Determinar si el dropdown debe ir hacia arriba o abajo
        let top = rect.bottom + 4;
        if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
            top = rect.top - dropdownHeight - 4;
        }

        setDropdownPosition({
            top: top,
            left: rect.left,
            width: Math.max(rect.width, 200),
        });
    }, [filteredOptions]);

    // Manejar clic fuera
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                containerRef.current && !containerRef.current.contains(target) &&
                dropdownRef.current && !dropdownRef.current.contains(target)
            ) {
                setIsOpen(false);
                setSearch('');
            }
        };

        const handleScroll = () => {
            if (isOpen) updateDropdownPosition();
        };

        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('scroll', handleScroll, true);
        window.addEventListener('resize', handleScroll);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('scroll', handleScroll, true);
            window.removeEventListener('resize', handleScroll);
        };
    }, [isOpen, updateDropdownPosition]);

    // Abrir y enfocar
    useEffect(() => {
        if (isOpen) {
            setIsMounted(true);
            updateDropdownPosition();
            setTimeout(() => inputRef.current?.focus(), 50);
        } else {
            const timer = setTimeout(() => setIsMounted(false), 200);
            return () => clearTimeout(timer);
        }
    }, [isOpen, updateDropdownPosition]);

    // Manejar selección
    const handleSelect = useCallback((option: any) => {
        const newValue = getOptionValue(option);
        onValueChange(newValue);
        setIsOpen(false);
        setSearch('');
    }, [onValueChange, getOptionValue]);

    // Limpiar selección
    const clearSelection = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        onValueChange('');
        setSearch('');
        setIsOpen(false);
    }, [onValueChange]);

    // Toggle dropdown
    const toggleDropdown = useCallback(() => {
        if (disabled) return;
        setIsOpen(prev => !prev);
    }, [disabled]);

    // Renderizar el label del trigger
    const renderTriggerLabel = useMemo(() => {
        if (!value || !selectedOption) {
            return placeholder;
        }
        return getOptionLabel(selectedOption);
    }, [value, selectedOption, placeholder, getOptionLabel]);

    return (
        <div className="relative w-full" ref={containerRef}>
            {/* Trigger */}
            <div
                className={cn(
                    'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm cursor-pointer',
                    'hover:bg-accent/50 transition-colors',
                    disabled && 'opacity-50 cursor-not-allowed hover:bg-background',
                    isOpen && 'ring-2 ring-ring ring-offset-2',
                    className
                )}
                onClick={toggleDropdown}
                aria-disabled={disabled}
                role="combobox"
                aria-expanded={isOpen}
                aria-controls={`${finalId}-dropdown`}
            >
                <span className={cn(
                    'flex-1 truncate text-left',
                    !value && 'text-muted-foreground'
                )}>
                    {renderTriggerLabel}
                </span>

                <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                    {value && !disabled && (
                        <X
                            className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer"
                            onClick={clearSelection}
                            aria-label="Limpiar selección"
                        />
                    )}
                    <ChevronDown className={cn(
                        'h-4 w-4 text-muted-foreground transition-transform duration-200',
                        isOpen && 'rotate-180'
                    )} />
                </div>
            </div>

            {/* Dropdown con Portal */}
            {isOpen && isMounted && createPortal(
                <div
                    id={`${finalId}-dropdown`}
                    ref={dropdownRef}
                    className="fixed z-[9999] rounded-md border bg-popover shadow-xl overflow-hidden"
                    style={{
                        top: dropdownPosition.top,
                        left: dropdownPosition.left,
                        width: dropdownPosition.width,
                        maxHeight: 'min(300px, calc(100vh - 20px))',
                    }}
                    role="listbox"
                    aria-label="Opciones"
                >
                    {/* Search Input */}
                    <div className="p-2 border-b sticky top-0 bg-popover z-10">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                            <Input
                                ref={inputRef}
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={searchPlaceholder}
                                className="pl-8 h-8 text-sm"
                                onClick={(e) => e.stopPropagation()}
                                aria-label="Buscar opciones"
                            />
                            {search && (
                                <X
                                    className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground hover:text-foreground cursor-pointer"
                                    onClick={() => setSearch('')}
                                />
                            )}
                        </div>
                    </div>

                    {/* Options List */}
                    <div className="overflow-y-auto p-1 max-h-[220px] bg-popover rounded-b-md">
                        {filteredOptions.length === 0 ? (
                            <div className="py-6 text-center text-sm text-muted-foreground">
                                {search ? 'No se encontraron resultados' : emptyMessage}
                            </div>
                        ) : (
                            filteredOptions.map((option, index) => {
                                const optionId = getOptionValue(option);
                                const isSelected = optionId === String(value);
                                const label = getOptionLabel(option);

                                return (
                                    <div
                                        key={`${finalId}-${optionId}-${index}`}
                                        className={cn(
                                            'flex cursor-pointer items-center rounded-sm px-3 py-2 text-sm transition-colors gap-2',
                                            'hover:bg-accent hover:text-accent-foreground',
                                            isSelected && 'bg-accent text-accent-foreground font-medium'
                                        )}
                                        onClick={() => handleSelect(option)}
                                        role="option"
                                        aria-selected={isSelected}
                                    >
                                        <span className="flex-1 truncate">{label}</span>
                                        {isSelected && (
                                            <Check className="h-4 w-4 text-primary flex-shrink-0" />
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Footer con contador */}
                    {filteredOptions.length > 0 && (
                        <div className="border-t px-3 py-1.5 text-xs text-muted-foreground bg-popover">
                            {filteredOptions.length} {filteredOptions.length === 1 ? 'opción' : 'opciones'}
                        </div>
                    )}
                </div>,
                document.body
            )}
        </div>
    );
}

// También exportamos un componente memoizado para mejor rendimiento
export const MemoizedFilterSelect = React.memo(FilterSelect);