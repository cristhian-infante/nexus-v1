import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/calidad-datos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::index
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:22
 * @route '/inventario/calidad-datos'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const CalidadDatosController = { index }

export default CalidadDatosController