import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DatePickerWithRangeProps {
    value?: { from?: string; to?: string };
    onChange: (value?: { from?: string; to?: string }) => void;
    className?: string;
}

export function DatePickerWithRange({
    value,
    onChange,
    className,
}: DatePickerWithRangeProps) {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: value?.from ? new Date(value.from) : undefined,
        to: value?.to ? new Date(value.to) : undefined,
    });

    const handleDateChange = (range: DateRange | undefined) => {
        setDate(range);
        if (range?.from || range?.to) {
            onChange({
                from: range?.from ? format(range.from, 'yyyy-MM-dd') : undefined,
                to: range?.to ? format(range.to, 'yyyy-MM-dd') : undefined,
            });
        } else {
            onChange(undefined);
        }
    };

    const selectedText = date?.from
        ? date?.to
            ? `${format(date.from, "dd/MM/yyyy", { locale: es })} - ${format(date.to, "dd/MM/yyyy", { locale: es })}`
            : format(date.from, "dd/MM/yyyy", { locale: es })
        : "Seleccionar rango";

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={cn(
                        "w-full justify-start text-left font-normal h-9",
                        !date?.from && "text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span className="truncate">{selectedText}</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={handleDateChange}
                    numberOfMonths={2}
                    locale={es}
                />
                {date?.from && (
                    <div className="p-3 border-t">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDateChange(undefined)}
                            className="w-full"
                        >
                            Limpiar
                        </Button>
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
}