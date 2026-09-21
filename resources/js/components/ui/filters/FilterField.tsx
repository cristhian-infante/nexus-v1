// resources/js/components/ui/filters/FilterField.tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { FilterConfig, FilterValue } from '@/types/filters';
import { MultiSelect } from "@/components/ui/multi-select";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
// 👈 IMPORTAMOS EL NUEVO COMPONENTE CREADO
import { FilterSelect } from "@/components/ui/filters/FilterSelect";

interface FilterFieldProps {
    config: FilterConfig;
    value: FilterValue;
    onChange: (value: FilterValue) => void;
}

export function FilterField({ config, value, onChange }: FilterFieldProps) {
    switch (config.type) {
        case 'select':
            return (
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                        {config.label}
                    </Label>
                    {/* 👈 USAMOS EL NUEVO FILTERSELECT PARA EVITAR DUPLICADOS */}
                    <FilterSelect
                        key={`filter-${config.key}`}
                        id={`filter-${config.key}`}
                        value={value as string || ''}
                        onValueChange={(val) => onChange(val || undefined)}
                        options={config.options || []}
                        placeholder={config.placeholder || 'Todos'}
                        className="h-9"
                    />
                </div>
            );

        case 'multiselect':
            return (
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                        {config.label}
                    </Label>
                    <MultiSelect
                        options={config.options || []}
                        value={value as string[] || []}
                        onChange={(val) => onChange(val.length > 0 ? val : undefined)}
                        placeholder={config.placeholder || 'Seleccionar...'}
                    />
                </div>
            );

        case 'date-range':
            return (
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                        {config.label}
                    </Label>
                    <DatePickerWithRange
                        value={value as { from?: string; to?: string } || { from: undefined, to: undefined }}
                        onChange={(range) => {
                            if (range?.from || range?.to) {
                                onChange(range);
                            } else {
                                onChange(undefined);
                            }
                        }}
                    />
                </div>
            );

        case 'boolean':
            return (
                <div className="flex items-center justify-between space-y-1.5 pt-1">
                    <Label className="text-xs font-medium text-muted-foreground">
                        {config.label}
                    </Label>
                    <Switch
                        checked={!!value}
                        onCheckedChange={(checked) => onChange(checked || undefined)}
                    />
                </div>
            );

        case 'text':
        default:
            return (
                <div className="space-y-1.5">
                    <Label className="text-xs font-medium text-muted-foreground">
                        {config.label}
                    </Label>
                    <Input
                        placeholder={config.placeholder || `Buscar...`}
                        value={value as string || ''}
                        onChange={(e) => onChange(e.target.value || undefined)}
                        className="h-9"
                    />
                </div>
            );
    }
}