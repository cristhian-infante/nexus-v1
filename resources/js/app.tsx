import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { configureEcho } from '@laravel/echo-react';
import { ConfirmDialog } from './components/ConfirmDialog';

/** Token CSRF vigente: se lee de la cookie en cada pedido porque cambia al iniciar sesión (SPA). */
const tokenXsrf = () =>
    decodeURIComponent(
        document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)?.[1] ?? '',
    );

configureEcho({
    broadcaster: 'reverb',
    // Autoriza los canales privados con la cookie de sesión y el token CSRF actual
    authorizer: (channel: { name: string }) => ({
        authorize: (
            socketId: string,
            callback: (
                error: Error | null,
                data: { auth: string; channel_data?: string } | null,
            ) => void,
        ) => {
            fetch('/broadcasting/auth', {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': tokenXsrf(),
                },
                body: JSON.stringify({
                    socket_id: socketId,
                    channel_name: channel.name,
                }),
            })
                .then((respuesta) =>
                    respuesta.ok
                        ? respuesta.json()
                        : Promise.reject(new Error(`HTTP ${respuesta.status}`)),
                )
                .then((datos: { auth: string; channel_data?: string }) =>
                    callback(null, datos),
                )
                .catch((error: Error) => callback(error, null));
        },
    }),
});

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
                <ConfirmDialog />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();

/* ============================================
 *  Registro del Service Worker (PWA)
 * ============================================ */
if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('/sw.js', { scope: '/' })
            .then((registration) => {
                console.log('Service Worker registrado:', registration.scope);

                // Buscar actualizaciones cada hora
                setInterval(
                    () => {
                        registration.update();
                    },
                    60 * 60 * 1000,
                );
            })
            .catch((error) => {
                console.error('Error al registrar SW:', error);
            });
    });
}
