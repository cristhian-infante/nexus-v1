// resources/js/hooks/use-tiempo-real.ts
import { router } from '@inertiajs/react';
import { echo, echoIsConfigured } from '@laravel/echo-react';
import { useEffect, useRef, useState } from 'react';

/** Sin la llave de Reverb en el build no se intenta conectar (evita errores y se usa el respaldo). */
const REVERB_CONFIGURADO = Boolean(import.meta.env.VITE_REVERB_APP_KEY);

/** Varios avisos seguidos (p. ej. guardar estado y comentar) se juntan en una sola recarga. */
const ESPERA_RECARGA_MS = 400;

type Opciones<TPayload> = {
    /** Canales privados, sin el prefijo "private-" */
    canales: string[];
    /** Nombre del evento (broadcastAs), sin el punto inicial */
    evento: string;
    /** Props que se recargan al llegar un aviso (y en el respaldo por consulta) */
    recargar: string[];
    /** Se llama con cada aviso; devolver false evita la recarga (p. ej. si el cambio lo hizo uno mismo) */
    alRecibir?: (payload: TPayload) => boolean | void;
    /** Respaldo si no hay conexión en tiempo real: cada cuánto consultar al servidor */
    respaldoMs?: number;
};

/**
 * Mantiene una pantalla al día: escucha canales privados de Reverb y, al llegar un aviso, recarga
 * solo las props indicadas. Si Reverb no está disponible, consulta cada `respaldoMs` mientras la
 * pestaña esté visible.
 *
 * @returns si hay conexión en tiempo real
 */
export function useTiempoReal<TPayload>({
    canales,
    evento,
    recargar,
    alRecibir,
    respaldoMs = 10_000,
}: Opciones<TPayload>): boolean {
    const [conectado, setConectado] = useState(false);
    const alRecibirRef = useRef(alRecibir);
    alRecibirRef.current = alRecibir;
    const recargarRef = useRef(recargar);
    recargarRef.current = recargar;

    const clave = canales.join('|');

    // Escucha en tiempo real
    useEffect(() => {
        if (
            !REVERB_CONFIGURADO ||
            !echoIsConfigured() ||
            canales.length === 0
        ) {
            return;
        }

        let temporizador: ReturnType<typeof setTimeout> | undefined;
        const recargarPronto = () => {
            clearTimeout(temporizador);
            temporizador = setTimeout(
                () => router.reload({ only: recargarRef.current }),
                ESPERA_RECARGA_MS,
            );
        };

        const alLlegar = (payload: TPayload) => {
            if (alRecibirRef.current?.(payload) !== false) {
                recargarPronto();
            }
        };

        try {
            const cliente = echo<'reverb'>();
            canales.forEach((canal) =>
                cliente.private(canal).listen(`.${evento}`, alLlegar),
            );

            // Estado de la conexión (pusher-js), para activar o no el respaldo por consulta
            const conexion = (
                cliente.connector as unknown as {
                    pusher?: { connection: PusherConexion };
                }
            ).pusher?.connection;
            const alCambiar = ({ current }: { current: string }) =>
                setConectado(current === 'connected');
            conexion?.bind('state_change', alCambiar);
            setConectado(conexion?.state === 'connected');

            return () => {
                clearTimeout(temporizador);
                conexion?.unbind('state_change', alCambiar);
                // stopListening y no leave: otros componentes (p. ej. la campana) comparten el canal
                canales.forEach((canal) =>
                    cliente
                        .private(canal)
                        .stopListening(`.${evento}`, alLlegar),
                );
            };
        } catch {
            setConectado(false);
            return () => clearTimeout(temporizador);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clave, evento]);

    // Respaldo: consultar cada tanto si no hay tiempo real
    useEffect(() => {
        if (conectado) {
            return;
        }

        const intervalo = setInterval(() => {
            if (document.visibilityState === 'visible') {
                router.reload({ only: recargarRef.current });
            }
        }, respaldoMs);

        return () => clearInterval(intervalo);
    }, [conectado, respaldoMs]);

    return conectado;
}

type PusherConexion = {
    state: string;
    bind: (
        evento: string,
        callback: (datos: { current: string }) => void,
    ) => void;
    unbind: (
        evento: string,
        callback: (datos: { current: string }) => void,
    ) => void;
};
