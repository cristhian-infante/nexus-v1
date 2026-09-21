// resources/js/pages/inventario/asignaciones/create/components/AsignacionActions.tsx

import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { router } from '@inertiajs/react';
import inventario from '@/routes/inventario';

interface Props {
    disabled: boolean;
    uploading: boolean;
}

export function AsignacionActions({ disabled, uploading }: Props) {
    return (
        <div className="flex justify-end gap-2 sticky bottom-0 bg-background py-3 border-t">
            <Button
                type="button"
                variant="outline"
                onClick={() => router.visit(inventario.asignaciones.index())}
                disabled={disabled || uploading}
            >
                Cancelar
            </Button>
            <Button type="submit" disabled={disabled || uploading}>
                {uploading ? (
                    <>
                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                        Procesando...
                    </>
                ) : (
                    <>
                        <Upload className="mr-2 h-4 w-4" />
                        Asignar Equipo
                    </>
                )}
            </Button>
        </div>
    );
}