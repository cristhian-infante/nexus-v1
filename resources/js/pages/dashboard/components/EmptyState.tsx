// resources/js/pages/dashboard/components/EmptyState.tsx
import { Card, CardContent } from '@/components/ui/card';
import { Package } from 'lucide-react';

export function EmptyState() {
    return (
        <Card className="shadow-sm">
            <CardContent className="p-8 text-center">
                <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                <p className="text-muted-foreground">No tienes equipos asignados actualmente</p>
            </CardContent>
        </Card>
    );
}