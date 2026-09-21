import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/actas/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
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
const admin = {
    index: Object.assign(index, index),
}

export default admin