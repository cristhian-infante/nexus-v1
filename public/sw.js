/* ============================================
 *  OCEANO - Service Worker
 *  Estrategia: Network-first con cache fallback
 * ============================================ */

const CACHE_NAME = 'oceano-v1';
const OFFLINE_URL = '/offline.html';

/* Instalación: precachea la página offline */
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll([OFFLINE_URL]).catch(() => { });
        })
    );
    self.skipWaiting();
});

/* Activación: limpia caches antiguas */
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

/* Fetch: network-first, fallback a cache, fallback a offline */
self.addEventListener('fetch', (event) => {
    const { request } = event;

    // ⚠️ Solo maneja GET
    if (request.method !== 'GET') return;

    // ⚠️ Ignora peticiones a otros dominios
    if (!request.url.startsWith(self.location.origin)) return;

    // ⚠️ Ignora peticiones de Inertia
    if (request.url.includes('/_inertia/')) return;
    if (request.headers.get('X-Inertia')) return;

    // ⚠️ Ignora Vite dev server (HMR)
    if (request.url.includes('/@vite/') || request.url.includes('/resources/')) return;

    event.respondWith(
        fetch(request)
            .then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, copy).catch(() => { });
                    });
                }
                return response;
            })
            .catch(() => {
                return caches.match(request).then((cached) => {
                    if (cached) return cached;

                    if (request.mode === 'navigate') {
                        return caches.match(OFFLINE_URL);
                    }

                    return new Response('Sin conexión', {
                        status: 503,
                        statusText: 'Service Unavailable',
                    });
                });
            })
    );
});