import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const logosCompanies = [
    {
        id: 1,
        name: "Oceano Seafood",
        path: "/storage/images/logos/osf.svg",
    },
    {
        id: 2,
        name: "Pesquera Altair",
        path: "/storage/images/logos/pesquera_altair.png",
    },
    {
        id: 3,
        name: "Colinas del Chipe",
        path: "/storage/images/logos/colinas_del_chipe.png",
    },
    {
        id: 4,
        name: "Oceano Fishing",
        path: "/storage/images/logos/oceanofishing.png",
    },
    {
        id: 5,
        name: "Port Logistics",
        path: "/storage/images/logos/plx.png",
    },
    {
        id: 6,
        name: "Bluefish Peru",
        path: "/storage/images/logos/BLUEFISH-logo.png",
    }
];

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="grid min-h-svh lg:grid-cols-2">
            {/* Columna Izquierda - Formulario */}
            <div className="flex flex-col gap-6 p-8 md:p-12 bg-[#0A1628]">
                <Link
                    href={home()}
                    className="flex justify-start"
                >
                    <div className="flex items-center gap-2">
                        <img
                            src="/storage/images/logos/oceanocorp.png"
                            alt="Oceano Corp"
                            className="h-10 w-auto object-contain brightness-0 invert"
                        />
                    </div>
                </Link>

                <div className="flex flex-1 items-center justify-center">
                    <div className="w-full max-w-sm">
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-white">{title}</h1>
                            <p className="text-sm text-white/50 mt-1">{description}</p>
                        </div>
                        {children}
                    </div>
                </div>

                {/* Logos de empresas - Parte inferior */}
                <div className="border-t border-white/10 pt-4">
                    <div className="grid grid-cols-6 gap-4">
                        {logosCompanies.map((company) => (
                            <div
                                key={company.id}
                                className="flex items-center justify-center"
                            >
                                <img
                                    src={company.path}
                                    alt={company.name}
                                    className="h-6 w-auto object-contain brightness-0 invert opacity-50 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Columna Derecha - Imagen */}
            <div className="relative hidden lg:block">
                <img
                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80"
                    alt="Oceano background"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-10">
                    <div className="max-w-md">
                        <h2 className="text-4xl font-black text-white mb-3 leading-tight">
                            Bienvenido al<br />
                            <span className="bg-gradient-to-r from-[#00A3E0] to-[#00D4FF] bg-clip-text text-transparent">
                                Ecosistema Oceano
                            </span>
                        </h2>
                        <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                            Gestiona tus equipos y solicita soporte técnico desde el corazón de nuestro holding.
                        </p>
                        <div className="flex items-center gap-4 mt-4">
                            <div className="flex items-center gap-2">
                                <span className="text-[#00A3E0]">🏢</span>
                                <span className="text-xs text-white/40">6 Empresas</span>
                            </div>
                            <div className="w-px h-4 bg-white/10" />
                            <div className="flex items-center gap-2">
                                <span className="text-[#00A3E0]">🌎</span>
                                <span className="text-xs text-white/40">20+ Países</span>
                            </div>
                            <div className="w-px h-4 bg-white/10" />
                            <div className="flex items-center gap-2">
                                <span className="text-[#00A3E0]">⚓</span>
                                <span className="text-xs text-white/40">Desde 2019</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}