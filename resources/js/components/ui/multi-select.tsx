// components/ui/multi-select.tsx
import * as React from "react";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandSeparator,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

interface MultiSelectProps {
    options: Array<{ value: string; label: string }>;
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
    className?: string;
    /** A partir de cuántos seleccionados se muestra "N seleccionados" en vez de "Primera +N". Default: 3 */
    summaryThreshold?: number;
}

export function MultiSelect({
    options,
    value,
    onChange,
    placeholder = "Seleccionar...",
    className,
    summaryThreshold = 3,
}: MultiSelectProps) {
    const [open, setOpen] = React.useState(false);

    const safeValue = Array.isArray(value) ? value : [];
    const safeOptions = Array.isArray(options) ? options : [];

    const allSelected = safeOptions.length > 0 && safeValue.length === safeOptions.length;
    const someSelected = safeValue.length > 0 && !allSelected;

    const handleSelect = (optionValue: string) => {
        const newValue = safeValue.includes(optionValue)
            ? safeValue.filter((v) => v !== optionValue)
            : [...safeValue, optionValue];
        onChange(newValue);
    };

    const handleToggleAll = () => {
        if (allSelected) {
            onChange([]);
        } else {
            onChange(safeOptions.map((o) => o.value));
        }
    };

    const selectedLabels = safeValue
        .map((v) => safeOptions.find((o) => o.value === v)?.label)
        .filter(Boolean) as string[];

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                        "w-full min-w-0 justify-between gap-2 h-9 font-normal",
                        className
                    )}
                    title={selectedLabels.join(", ") || undefined}
                >
                    {/* Siempre en una sola línea: nunca crece de alto ni se desborda */}
                    <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
                        {selectedLabels.length === 0 ? (
                            <span className="truncate text-muted-foreground">{placeholder}</span>
                        ) : allSelected && safeOptions.length > 1 ? (
                            <span className="truncate">Todos</span>
                        ) : selectedLabels.length > summaryThreshold ? (
                            <span className="truncate">{selectedLabels.length} seleccionados</span>
                        ) : (
                            <>
                                {/* Primera opción (se recorta con "…" si no entra) + contador del resto */}
                                <Badge variant="secondary" className="min-w-0 shrink">
                                    <span className="min-w-0 truncate">{selectedLabels[0]}</span>
                                </Badge>
                                {selectedLabels.length > 1 && (
                                    <Badge variant="secondary" className="shrink-0">
                                        +{selectedLabels.length - 1}
                                    </Badge>
                                )}
                            </>
                        )}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                        {safeValue.length > 0 && (
                            <X
                                className="h-4 w-4 opacity-50 hover:opacity-100"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange([]);
                                }}
                            />
                        )}
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                    <CommandInput placeholder="Buscar..." />
                    <CommandEmpty>No se encontraron opciones</CommandEmpty>
                    <CommandGroup>
                        <CommandItem value="__toggle_all__" onSelect={handleToggleAll}>
                            <div
                                className={cn(
                                    "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                    allSelected
                                        ? "bg-primary text-primary-foreground"
                                        : someSelected
                                            ? "bg-primary/40 text-primary-foreground"
                                            : "opacity-50"
                                )}
                            >
                                {(allSelected || someSelected) && <Check className="h-3 w-3" />}
                            </div>
                            <span className="font-medium">
                                {allSelected ? "Deseleccionar todo" : "Seleccionar todo"}
                            </span>
                        </CommandItem>
                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup>
                        {safeOptions.map((option) => (
                            <CommandItem
                                key={option.value}
                                value={option.value}
                                onSelect={() => handleSelect(option.value)}
                            >
                                <div
                                    className={cn(
                                        "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                        safeValue.includes(option.value)
                                            ? "bg-primary text-primary-foreground"
                                            : "opacity-50"
                                    )}
                                >
                                    {safeValue.includes(option.value) && <Check className="h-3 w-3" />}
                                </div>
                                {option.label}
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </Command>
            </PopoverContent>
        </Popover>
    );
}