import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/solicitudes/areas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::index
 * @see app/Http/Controllers/Solicitudes/AreaController.php:26
 * @route '/soporte/solicitudes/areas'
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
/**
* @see \App\Http\Controllers\Solicitudes\AreaController::store
 * @see app/Http/Controllers/Solicitudes/AreaController.php:51
 * @route '/soporte/solicitudes/areas'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/areas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::store
 * @see app/Http/Controllers/Solicitudes/AreaController.php:51
 * @route '/soporte/solicitudes/areas'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::store
 * @see app/Http/Controllers/Solicitudes/AreaController.php:51
 * @route '/soporte/solicitudes/areas'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\AreaController::store
 * @see app/Http/Controllers/Solicitudes/AreaController.php:51
 * @route '/soporte/solicitudes/areas'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::store
 * @see app/Http/Controllers/Solicitudes/AreaController.php:51
 * @route '/soporte/solicitudes/areas'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Solicitudes\AreaController::sincronizarAd
 * @see app/Http/Controllers/Solicitudes/AreaController.php:59
 * @route '/soporte/solicitudes/areas/sincronizar-ad'
 */
export const sincronizarAd = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sincronizarAd.url(options),
    method: 'post',
})

sincronizarAd.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/areas/sincronizar-ad',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::sincronizarAd
 * @see app/Http/Controllers/Solicitudes/AreaController.php:59
 * @route '/soporte/solicitudes/areas/sincronizar-ad'
 */
sincronizarAd.url = (options?: RouteQueryOptions) => {
    return sincronizarAd.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::sincronizarAd
 * @see app/Http/Controllers/Solicitudes/AreaController.php:59
 * @route '/soporte/solicitudes/areas/sincronizar-ad'
 */
sincronizarAd.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sincronizarAd.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\AreaController::sincronizarAd
 * @see app/Http/Controllers/Solicitudes/AreaController.php:59
 * @route '/soporte/solicitudes/areas/sincronizar-ad'
 */
    const sincronizarAdForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sincronizarAd.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::sincronizarAd
 * @see app/Http/Controllers/Solicitudes/AreaController.php:59
 * @route '/soporte/solicitudes/areas/sincronizar-ad'
 */
        sincronizarAdForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sincronizarAd.url(options),
            method: 'post',
        })
    
    sincronizarAd.form = sincronizarAdForm
/**
* @see \App\Http\Controllers\Solicitudes\AreaController::update
 * @see app/Http/Controllers/Solicitudes/AreaController.php:70
 * @route '/soporte/solicitudes/areas/{area}'
 */
export const update = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/soporte/solicitudes/areas/{area}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::update
 * @see app/Http/Controllers/Solicitudes/AreaController.php:70
 * @route '/soporte/solicitudes/areas/{area}'
 */
update.url = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        area: typeof args.area === 'object'
                ? args.area.id
                : args.area,
                }

    return update.definition.url
            .replace('{area}', parsedArgs.area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::update
 * @see app/Http/Controllers/Solicitudes/AreaController.php:70
 * @route '/soporte/solicitudes/areas/{area}'
 */
update.put = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Solicitudes\AreaController::update
 * @see app/Http/Controllers/Solicitudes/AreaController.php:70
 * @route '/soporte/solicitudes/areas/{area}'
 */
    const updateForm = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::update
 * @see app/Http/Controllers/Solicitudes/AreaController.php:70
 * @route '/soporte/solicitudes/areas/{area}'
 */
        updateForm.put = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Solicitudes\AreaController::destroy
 * @see app/Http/Controllers/Solicitudes/AreaController.php:77
 * @route '/soporte/solicitudes/areas/{area}'
 */
export const destroy = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/soporte/solicitudes/areas/{area}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::destroy
 * @see app/Http/Controllers/Solicitudes/AreaController.php:77
 * @route '/soporte/solicitudes/areas/{area}'
 */
destroy.url = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { area: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { area: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    area: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        area: typeof args.area === 'object'
                ? args.area.id
                : args.area,
                }

    return destroy.definition.url
            .replace('{area}', parsedArgs.area.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\AreaController::destroy
 * @see app/Http/Controllers/Solicitudes/AreaController.php:77
 * @route '/soporte/solicitudes/areas/{area}'
 */
destroy.delete = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Solicitudes\AreaController::destroy
 * @see app/Http/Controllers/Solicitudes/AreaController.php:77
 * @route '/soporte/solicitudes/areas/{area}'
 */
    const destroyForm = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\AreaController::destroy
 * @see app/Http/Controllers/Solicitudes/AreaController.php:77
 * @route '/soporte/solicitudes/areas/{area}'
 */
        destroyForm.delete = (args: { area: number | { id: number } } | [area: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const areas = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
sincronizarAd: Object.assign(sincronizarAd, sincronizarAd),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default areas