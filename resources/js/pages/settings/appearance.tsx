// resources/js/pages/settings/appearance.tsx

import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import { edit as editAppearance } from '@/routes/appearance';

export default function Appearance() {
    return (
        <>
            <Head title="Apariencia" />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                    <h3 className="text-sm font-semibold">Apariencia</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Personaliza el tema visual de la aplicación.
                    </p>
                </div>

                <div className="md:col-span-8">
                    <AppearanceTabs />
                </div>
            </div>
        </>
    );
}

Appearance.layout = {
    breadcrumbs: [{ title: 'Apariencia', href: editAppearance() }],
};