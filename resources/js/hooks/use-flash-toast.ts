import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FlashToast } from '@/types/ui';

/**
 * Claves de error que no son mensajes para la persona: datos que el backend manda para que una
 * pantalla abra su propio diálogo (p. ej. la confirmación de doble asignación).
 */
const ERRORES_INTERNOS = new Set([
    'tiene_asignacion_activa',
    'asignacion_activa',
]);

const MENSAJES_HTTP: Record<number, string> = {
    403: 'No tienes permiso para realizar esta acción.',
    404: 'No se encontró lo que buscabas. Puede que se haya eliminado.',
    413: 'Los archivos son demasiado pesados para enviarlos.',
    419: 'Tu sesión expiró. Recarga la página e intenta de nuevo.',
    429: 'Demasiados intentos seguidos. Espera un momento.',
};

/**
 * Todos los mensajes del sistema salen por toast: los de éxito (flash "toast" del backend), los
 * errores de validación, los del servidor y la falta de conexión. Así ninguna acción se queda
 * "cargando" sin decir qué pasó.
 */
/**
 * Muestra el toast que manda el backend. El id evita duplicarlo si llega por dos caminos
 * (el evento de Inertia y la lectura de la página inicial).
 */
function mostrarToast(flash: Record<string, unknown> | undefined): void {
    const data = flash?.toast as FlashToast | undefined;
    if (!data?.message) {
        return;
    }
    toast[data.type](data.message, {
        id: `flash:${data.type}:${data.message}`,
    });
}

/**
 * Mensaje que llegó con una carga completa de la página (p. ej. cuando Inertia recarga todo
 * porque cambió la versión del frontend). Ese evento se dispara antes de que este hook escuche,
 * así que se lee de los datos de la página inicial.
 */
function flashDeLaCargaInicial(): Record<string, unknown> | undefined {
    try {
        const json = document.querySelector(
            'script[data-page="app"]',
        )?.textContent;
        return json ? JSON.parse(json)?.flash : undefined;
    } catch {
        return undefined;
    }
}

export function useFlashToast(): void {
    useEffect(() => {
        mostrarToast(flashDeLaCargaInicial());

        const quitarFlash = router.on('flash', (event) => {
            mostrarToast((event as CustomEvent).detail?.flash);
        });

        // Errores de validación (422): el primero en un toast; los campos siguen marcando el suyo
        const quitarError = router.on('error', (event) => {
            const mensajes = Object.entries(event.detail.errors ?? {})
                .filter(([clave]) => !ERRORES_INTERNOS.has(clave))
                .map(([, mensaje]) => String(mensaje));

            if (mensajes.length === 0) {
                return;
            }

            // Los siguientes van en la descripción (útil cuando el error no tiene un campo visible)
            const resto = [...new Set(mensajes.slice(1))];
            toast.error(mensajes[0], {
                description:
                    resto.length > 0
                        ? resto.slice(0, 2).join(' · ') +
                          (resto.length > 2
                              ? ` (+${resto.length - 2} más)`
                              : '')
                        : undefined,
            });
        });

        // Respuestas que no son de Inertia: permisos, sesión vencida, errores del servidor
        const quitarHttp = router.on('httpException', (event) => {
            const estado = event.detail.response.status;
            toast.error(
                MENSAJES_HTTP[estado] ??
                    'Ocurrió un error en el servidor. Intenta de nuevo; si sigue pasando, avisa a TI.',
            );

            // En desarrollo se deja la ventana de error de Laravel (sirve para depurar)
            if (!import.meta.env.DEV) {
                return false;
            }
        });

        const quitarRed = router.on('networkError', () => {
            toast.error(
                'No hay conexión con el servidor. Revisa tu red e intenta de nuevo.',
            );
        });

        return () => {
            quitarFlash();
            quitarError();
            quitarHttp();
            quitarRed();
        };
    }, []);
}
