// import AppLogoIcon from '@/components/app-logo-icon';

// export default function AppLogo() {
//     return (
//         <>
//             <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
//                 <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
//             </div>
//             <div className="ml-1 grid flex-1 text-left text-sm">
//                 <span className="mb-0.5 truncate leading-tight font-semibold">
//                     Nexus
//                 </span>
//             </div>
//         </>
//     );
// }

import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { empresa } = usePage().props as any;

    if (!empresa?.logo) {
        return (
            <div className="flex items-center gap-2">
                <div className="bg-primary flex size-8 items-center justify-center rounded-md">
                    <span className="text-primary-foreground text-sm font-bold">
                        {empresa?.nombre?.charAt(0) || 'E'}
                    </span>
                </div>
                <span className="text-sm font-semibold">{empresa?.nombre || 'Empresa'}</span>
            </div>
        );
    }

    return (
        <>
            <link rel="preload" as="image" href={`/${empresa.logo}`} />
            <img
                src={`/${empresa.logo}`}
                alt={empresa.nombre}
                className="h-8 lg:h-10 w-auto object-contain brightness-0 invert-[0.8]"
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                }}
                width={128}
                height={128}
                loading="eager"
                fetchPriority="high"
                decoding="async"
            />
        </>
    );
}