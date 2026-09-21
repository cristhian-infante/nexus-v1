// components/ui/multi-select.tsx
import * as React from "react";
import { X } from "lucide-react";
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
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

interface MultiSelectProps {
    options: Array<{ value: string; label: string }>;
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
    className?: string;
}

export function MultiSelect({
    options,
    value,
    onChange,
    placeholder = "Seleccionar...",
    className,
}: MultiSelectProps) {
    const [open, setOpen] = React.useState(false);

    // 👇 Normaliza el value para asegurar que siempre sea un array
    const safeValue = Array.isArray(value) ? value : [];
    const safeOptions = Array.isArray(options) ? options : [];

    const handleSelect = (optionValue: string) => {
        const newValue = safeValue.includes(optionValue)
            ? safeValue.filter((v) => v !== optionValue)
            : [...safeValue, optionValue];
        onChange(newValue);
    };

    const handleRemove = (optionValue: string) => {
        onChange(safeValue.filter((v) => v !== optionValue));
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
                    <div className="flex flex-wrap gap-1">
                        {selectedLabels.length > 0 ? (
                            selectedLabels.map((label) => (
                                <Badge
                                    key={label}
                                    variant="secondary"
                                    className="mr-1"
                                >
                                    {label}
                                </Badge>
                            ))
                        ) : (
                            <span className="text-muted-foreground">
                                {placeholder}
                            </span>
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
                                    {safeValue.includes(option.value) && "✓"}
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