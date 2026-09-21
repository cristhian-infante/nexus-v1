interface Props {
    icon?: React.ComponentType<{
        className?: string;
    }>;
    message?: string;
}

export default function DataTableEmpty({
    icon: Icon,
    message = "No se encontraron registros",
}: Props) {
    return (
        <div className="flex flex-col items-center justify-center py-10">
            {Icon && (
                <Icon className="text-muted-foreground mb-3 h-12 w-12" />
            )}

            <p className="text-muted-foreground text-sm">
                {message}
            </p>
        </div>
    );
}