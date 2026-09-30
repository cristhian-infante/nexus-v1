import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/zonas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
export const update = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/zonas/{zona}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
update.url = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zona: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zona: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zona: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zona: typeof args.zona === 'object'
                ? args.zona.id
                : args.zona,
                }

    return update.definition.url
            .replace('{zona}', parsedArgs.zona.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
update.put = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
    const updateForm = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
        updateForm.put = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
export const destroy = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/zonas/{zona}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
destroy.url = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zona: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zona: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zona: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zona: typeof args.zona === 'object'
                ? args.zona.id
                : args.zona,
                }

    return destroy.definition.url
            .replace('{zona}', parsedArgs.zona.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
destroy.delete = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
    const destroyForm = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
        destroyForm.delete = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const zonas = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default zonas