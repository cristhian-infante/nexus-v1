<?php

namespace App\Services\Seguridad;

use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\LazyCollection;
use RuntimeException;

/**
 * Lectura del directorio de Microsoft Graph con un token de APLICACIÓN (client credentials):
 * no depende de que alguien inicie sesión. Usa la app de Entra del login
 * (services.microsoft) y las URL de services.microsoft_graph, que en pruebas apuntan a la
 * API simulada (nexus-api-simulada).
 */
class DirectorioGraph
{
    /** Campos de /users que usa Nexus: los mismos que lee el login (DNI en el fax) */
    private const CAMPOS = 'id,displayName,givenName,surname,mail,userPrincipalName,department,jobTitle,faxNumber,employeeType,accountEnabled,userType';

    public function configurado(): bool
    {
        return filled(config('services.microsoft.client_id'))
            && filled(config('services.microsoft.client_secret'))
            && filled(config('services.microsoft.tenant'));
    }

    /**
     * Todas las cuentas del directorio, con su jefe, página por página (@odata.nextLink).
     *
     * @return LazyCollection<int, array<string, mixed>>
     */
    public function cuentas(): LazyCollection
    {
        return LazyCollection::make(function () {
            $siguiente = $this->url('/v1.0/users');
            $parametros = [
                '$select' => self::CAMPOS,
                '$expand' => 'manager($select=displayName,mail,userPrincipalName)',
                '$top' => 999,
            ];

            $pedidas = [];

            while ($siguiente) {
                // Una página que se repite dejaría la sincronización en un ciclo sin fin
                if (isset($pedidas[$siguiente])) {
                    throw new RuntimeException('Microsoft Graph repitió una página del listado de usuarios.');
                }
                $pedidas[$siguiente] = true;

                $pagina = $this->pedir($siguiente, $parametros);
                $parametros = []; // el nextLink ya trae los parámetros

                foreach ($pagina['value'] ?? [] as $cuenta) {
                    yield $cuenta;
                }

                $siguiente = $pagina['@odata.nextLink'] ?? null;
            }
        });
    }

    /**
     * Object ID y nombre de los grupos de una cuenta (para traducirlos a roles).
     *
     * @return list<string>
     */
    public function grupos(string $objectId): array
    {
        $respuesta = $this->pedir($this->url("/v1.0/users/{$objectId}/memberOf"), ['$select' => 'id,displayName']);

        return collect($respuesta['value'] ?? [])
            ->filter(fn (array $item) => ($item['@odata.type'] ?? '#microsoft.graph.group') === '#microsoft.graph.group')
            ->flatMap(fn (array $grupo) => array_filter([$grupo['id'] ?? null, $grupo['displayName'] ?? null]))
            ->map(fn ($valor) => (string) $valor)
            ->values()
            ->all();
    }

    /**
     * @param  array<string, mixed>  $parametros
     * @return array<string, mixed>
     */
    private function pedir(string $url, array $parametros = []): array
    {
        // Sin parámetros se manda null: un arreglo vacío borraría la consulta del nextLink ($skiptoken)
        $respuesta = $this->cliente()->get($url, $parametros === [] ? null : $parametros);

        if ($respuesta->failed()) {
            throw new RuntimeException('Microsoft Graph respondió '.$respuesta->status().': '.($respuesta->json('error.message') ?? $respuesta->body()));
        }

        return $respuesta->json() ?? [];
    }

    private function cliente(): PendingRequest
    {
        return Http::withToken($this->token())->acceptJson()->timeout(30)->retry(2, 1000, throw: false);
    }

    /** Token de aplicación, guardado mientras dure (Microsoft lo da por una hora). */
    private function token(): string
    {
        // La clave incluye la URL y la app: al pasar de la API simulada a la real no se reusa el token
        $clave = 'entra.graph.token.'.md5(config('services.microsoft_graph.token_url').'|'.config('services.microsoft.client_id'));

        return Cache::remember($clave, now()->addMinutes(50), function () {
            $tenant = config('services.microsoft.tenant');
            $respuesta = Http::asForm()->timeout(15)->post(config('services.microsoft_graph.token_url')."/{$tenant}/oauth2/v2.0/token", [
                'grant_type' => 'client_credentials',
                'client_id' => config('services.microsoft.client_id'),
                'client_secret' => config('services.microsoft.client_secret'),
                'scope' => 'https://graph.microsoft.com/.default',
            ]);

            if ($respuesta->failed() || ! $respuesta->json('access_token')) {
                throw new RuntimeException('No se pudo obtener el token de Microsoft: '.($respuesta->json('error_description') ?? $respuesta->body()));
            }

            return $respuesta->json('access_token');
        });
    }

    private function url(string $ruta): string
    {
        return config('services.microsoft_graph.url').$ruta;
    }
}
