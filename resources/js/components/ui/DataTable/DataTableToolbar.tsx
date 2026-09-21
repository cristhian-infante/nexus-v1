import { Input } from "@/components/ui/input";

interface Props {
    globalFilter: string;
    setGlobalFilter: (
        value: string
    ) => void;

    searchPlaceholder?: string;

    children?: React.ReactNode;
}

export default function DataTableToolbar({
    globalFilter,
    setGlobalFilter,
    searchPlaceholder = "Buscar...",
    children,
}: Props) {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <Input
                placeholder={searchPlaceholder}
                value={globalFilter}
                onChange={(e) =>
                    setGlobalFilter(
                        e.target.value
                    )
                }
                className="max-w-sm"
            />

            <div className="flex items-center gap-2">
                {children}
            </div>

        </div>
    );
}