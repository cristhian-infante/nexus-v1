import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { dashboard, login } from '@/routes';
// import { register } from '@/routes';

const HEADING_FONT = "'Sora', ui-sans-serif, system-ui, sans-serif";
const BODY_FONT = "'Source Sans 3', ui-sans-serif, system-ui, sans-serif";

const CONTACT = {
    phone: '+511 716 6601',
    phoneHref: 'tel:+5117166601',
    email: 'soporte@oceano.pe',
};

const companies = [
    { id: 1, name: 'Oceano Seafood', path: '/storage/images/logos/osf.svg' },
    { id: 2, name: 'Pesquera Altair', path: '/storage/images/logos/pesquera_altair.png' },
    { id: 3, name: 'Inmobiliaria Colinas S.A.C.', path: '/storage/images/logos/colinas_del_chipe.png' },
    { id: 4, name: 'Oceano Fishing Services S.A.C.', path: '/storage/images/logos/oceanofishing.png' },
    { id: 5, name: 'Port Logistics S.A.C.', path: '/storage/images/logos/plx.png' },
    { id: 6, name: 'Bluefish Peru S.A.C.', path: '/storage/images/logos/BLUEFISH-logo.png' },
];

const stats = [
    { value: '2019', label: 'Año de fundación' },
    { value: '6', label: 'Empresas' },
    { value: '4', label: 'Plantas' },
    { value: '20+', label: 'Países' },
];

/* ---------- Iconos ---------- */

const iconProps = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
};

function IconDesktop({ className }: { className?: string }) {
    return (
        <svg {...iconProps} className={className}>
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M9 20h6M12 16v4" />
        </svg>
    );
}

function IconSupport({ className }: { className?: string }) {
    return (
        <svg {...iconProps} className={className}>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3.5" />
            <path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9" />
        </svg>
    );
}

function IconPhone({ className }: { className?: string }) {
    return (
        <svg {...iconProps} className={className}>
            <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
    );
}

function IconMail({ className }: { className?: string }) {
    return (
        <svg {...iconProps} className={className}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
        </svg>
    );
}

/* ---------- Logo de empresa (con fallback a texto) ---------- */

function CompanyLogo({ name, path }: { name: string; path: string }) {
    const [failed, setFailed] = useState(false);

    return (
        <div className="flex min-h-[88px] items-center justify-center bg-[#0B1B33] px-5 py-5 transition-colors hover:bg-[#0D2847]">
            {failed ? (
                <span className="text-center text-xs font-semibold leading-snug text-white/70">{name}</span>
            ) : (
                <img
                    src={path}
                    alt={name}
                    loading="lazy"
                    onError={() => setFailed(true)}
                    className="h-9 w-auto max-w-full object-contain opacity-90 brightness-0 invert lg:h-10"
                />
            )}
        </div>
    );
}

/* ---------- Página ---------- */

const primaryBtn =
    'inline-flex items-center justify-center rounded-lg bg-[#00A3E0] px-6 py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-[#00A3E0]/20 transition-colors hover:bg-[#00D4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]';

const secondaryBtn =
    'inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00A3E0]/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Oceano Corp - Sistema Corporativo">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Source+Sans+3:wght@400;500;600&display=swap"
                />
            </Head>

            <div
                className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#0A1628] text-white"
                style={{ fontFamily: BODY_FONT }}
            >
                {/* Fondo */}
                <div className="pointer-events-none absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D2847] to-[#0A1628]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(0,163,224,0.12),transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_85%,rgba(0,163,224,0.06),transparent_50%)]" />
                    <div
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0A1628] to-transparent" />
                </div>

                {/* Header */}
                <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A1628]/90 backdrop-blur">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                        <img
                            src="/storage/images/logos/oceanocorp.png"
                            alt="Oceano Corp"
                            className="h-9 w-auto object-contain brightness-0 invert sm:h-10"
                        />
                        {auth.user ? (
                            <Link href={dashboard()} className={`${primaryBtn} !px-4 !py-2`}>
                                Ir al panel
                            </Link>
                        ) : (
                            <Link href={login()} className={`${primaryBtn} !px-4 !py-2`}>
                                Iniciar sesión
                            </Link>
                        )}
                    </div>
                </header>

                <main className="relative z-10 flex flex-1 flex-col">
                    {/* Hero */}
                    <section className="relative flex flex-1 items-center overflow-hidden">
                        {/* Oleaje sutil */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden" aria-hidden="true">
                            <svg
                                className="oc-tide absolute bottom-0 left-0 h-full w-[200%]"
                                viewBox="0 0 1200 120"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M0 60 C150 20 450 100 600 60 C750 20 1050 100 1200 60 V120 H0 Z"
                                    fill="#00A3E0"
                                    fillOpacity="0.06"
                                />
                            </svg>
                            <svg
                                className="oc-tide absolute bottom-0 left-0 h-3/4 w-[200%]"
                                style={{ animationDuration: '65s' }}
                                viewBox="0 0 1200 120"
                                preserveAspectRatio="none"
                            >
                                <path
                                    d="M0 60 C150 20 450 100 600 60 C750 20 1050 100 1200 60 V120 H0 Z"
                                    fill="#00A3E0"
                                    fillOpacity="0.04"
                                />
                            </svg>
                        </div>

                        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
                            {/* Columna izquierda */}
                            <div>
                                <h1
                                    className="oc-rise text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
                                    style={{ fontFamily: HEADING_FONT, ['--d' as string]: '0ms' }}
                                >
                                    Bienvenido al
                                    <br />
                                    Ecosistema Oceano
                                </h1>

                                <p
                                    className="oc-rise mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg"
                                    style={{ ['--d' as string]: '120ms' }}
                                >
                                    Gestiona tus equipos y solicita soporte técnico desde el portal corporativo de
                                    nuestro holding.
                                </p>

                                <div
                                    className="oc-rise mt-8 flex flex-wrap gap-3"
                                    style={{ ['--d' as string]: '220ms' }}
                                >
                                    {auth.user ? (
                                        <Link href={dashboard()} className={primaryBtn}>
                                            Ir al panel
                                        </Link>
                                    ) : (
                                        <Link href={login()} className={primaryBtn}>
                                            Iniciar sesión
                                        </Link>
                                    )}
                                    {/* {!auth.user && (
                                        <Link href={register()} className={secondaryBtn}>
                                            Registrarse
                                        </Link>
                                    )} */}
                                    <a href={`mailto:${CONTACT.email}`} className={secondaryBtn}>
                                        Escribir a soporte
                                    </a>
                                </div>

                                <dl
                                    className="oc-rise mt-12 grid max-w-xl grid-cols-2 gap-y-6 sm:grid-cols-4"
                                    style={{ ['--d' as string]: '320ms' }}
                                >
                                    {stats.map((stat) => (
                                        <div key={stat.label} className="border-l border-white/15 pl-4">
                                            <dt className="sr-only">{stat.label}</dt>
                                            <dd
                                                className="text-2xl font-semibold text-[#00A3E0]"
                                                style={{ fontFamily: HEADING_FONT }}
                                            >
                                                {stat.value}
                                            </dd>
                                            <dd className="mt-0.5 text-sm text-white/55" aria-hidden="true">
                                                {stat.label}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            {/* Columna derecha: empresas */}
                            <div className="oc-rise" style={{ ['--d' as string]: '260ms' }}>
                                <h2
                                    className="mb-4 text-sm font-semibold text-white/80"
                                    style={{ fontFamily: HEADING_FONT }}
                                >
                                    Empresas del holding
                                </h2>
                                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-2">
                                    {companies.map((company) => (
                                        <CompanyLogo key={company.id} name={company.name} path={company.path} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Qué puedes hacer + contacto */}
                    <section className="relative border-t border-white/10 bg-[#081221]/70 backdrop-blur-sm">
                        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-3 md:gap-12">
                            <div className="flex gap-4">
                                <IconDesktop className="mt-0.5 h-6 w-6 shrink-0 text-[#00A3E0]" />
                                <div>
                                    <h2 className="text-base font-semibold" style={{ fontFamily: HEADING_FONT }}>
                                        Gestiona tus equipos
                                    </h2>
                                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                                        Consulta y administra los equipos asignados a tu empresa desde un solo lugar.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <IconSupport className="mt-0.5 h-6 w-6 shrink-0 text-[#00A3E0]" />
                                <div>
                                    <h2 className="text-base font-semibold" style={{ fontFamily: HEADING_FONT }}>
                                        Solicita soporte técnico
                                    </h2>
                                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                                        Registra tu solicitud y recibe atención del equipo de TI del holding.
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-base font-semibold" style={{ fontFamily: HEADING_FONT }}>
                                    ¿Necesitas ayuda?
                                </h2>
                                <ul className="mt-3 space-y-2 text-sm">
                                    <li>
                                        <a
                                            href={CONTACT.phoneHref}
                                            className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-[#00D4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]"
                                        >
                                            <IconPhone className="h-4 w-4 text-[#00A3E0]" />
                                            {CONTACT.phone}
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={`mailto:${CONTACT.email}`}
                                            className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-[#00D4FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D4FF]"
                                        >
                                            <IconMail className="h-4 w-4 text-[#00A3E0]" />
                                            {CONTACT.email}
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="relative z-10 border-t border-white/10 bg-[#0A1628]">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-6 py-4 text-xs text-white/45 sm:flex-row">
                        <p>
                            © {new Date().getFullYear()} Oceano Corporation S.A. · RUC 20605018620
                        </p>
                        <p>Portal corporativo de Oceano Corp</p>
                    </div>
                </footer>
            </div>

            <style>{`
                @keyframes oc-rise {
                    from { opacity: 0; transform: translateY(14px); }
                    to   { opacity: 1; transform: none; }
                }
                @keyframes oc-tide {
                    from { transform: translateX(0); }
                    to   { transform: translateX(-50%); }
                }
                .oc-rise {
                    opacity: 0;
                    animation: oc-rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
                    animation-delay: var(--d, 0ms);
                }
                .oc-tide { animation: oc-tide 40s linear infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .oc-rise { opacity: 1; animation: none; }
                    .oc-tide { animation: none; }
                }
            `}</style>
        </>
    );
}