// resources/js/components/shared/MobileList.tsx

import { ReactNode } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface MobileListProps<T> {
    data: T[];
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onPageChange: (page: number) => void;
    currentPage: number;
    lastPage: number;
    renderItem: (item: T) => ReactNode;
    searchPlaceholder?: string;
    emptyMessage?: string;
    className?: string;
}

export function MobileList<T>({
    data,
    searchTerm,
    onSearchChange,
    onPageChange,
    currentPage,
    lastPage,
    renderItem,
    searchPlaceholder = 'Buscar...',
    emptyMessage = 'No se encontraron resultados',
    className = '',
}: MobileListProps<T>) {
    return (
        <div className={`flex flex-col gap-3 ${className}`}>
            {/* Búsqueda */}
            <div className="relative">
                <Input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="h-10"
                />
            </div>

            {/* Lista de items */}
            <div className="flex flex-col gap-2">
                {data.length === 0 ? (
                    <Card className="shadow-sm">
                        <CardContent className="p-8 text-center text-muted-foreground">
                            {emptyMessage}
                        </CardContent>
                    </Card>
                ) : (
                    data.map((item, index) => (
                        <Card key={index} className="shadow-sm">
                            <CardContent className="p-4">
                                {renderItem(item)}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {/* Paginación */}
            {lastPage > 1 && (
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Página {currentPage} de {lastPage}</span>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage <= 1}
                            onClick={() => onPageChange(currentPage - 1)}
                        >
                            Anterior
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={currentPage >= lastPage}
                            onClick={() => onPageChange(currentPage + 1)}
                        >
                            Siguiente
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}