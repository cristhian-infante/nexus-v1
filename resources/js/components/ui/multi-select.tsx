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
    /** A partir de cuántos seleccionados se resume como "N seleccionados" en vez de mostrar cada badge. Default: 3 */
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
                        "w-full justify-between h-9 font-normal",
                        className
                    )}
                >
                    <div className="flex flex-wrap gap-1 overflow-hidden">
                        {selectedLabels.length === 0 ? (
                            <span className="text-muted-foreground">{placeholder}</span>
                        ) : selectedLabels.length > summaryThreshold ? (
                            <span>
                                {allSelected ? "Todos" : `${selectedLabels.length} seleccionados`}
                            </span>
                        ) : (
                            selectedLabels.map((label) => (
                                <Badge key={label} variant="secondary" className="mr-1">
                                    {label}
                                </Badge>
                            ))
                        )}
                    </div>
                    <div className="flex items-center gap-1">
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