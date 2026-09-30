import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/tiempos',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
        updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const slas = {
    update: Object.assign(update, update),
}

export default slas