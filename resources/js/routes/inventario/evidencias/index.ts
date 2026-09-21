import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::store
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:23
 * @route '/inventario/evidencias'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/evidencias',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::store
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:23
 * @route '/inventario/evidencias'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::store
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:23
 * @route '/inventario/evidencias'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::store
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:23
 * @route '/inventario/evidencias'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::store
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:23
 * @route '/inventario/evidencias'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
export const byEquipo = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: byEquipo.url(args, options),
    method: 'get',
})

byEquipo.definition = {
    methods: ["get","head"],
    url: '/inventario/evidencias/equipo/{equipoId}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
byEquipo.url = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipoId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipoId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipoId: args.equipoId,
                }

    return byEquipo.definition.url
            .replace('{equipoId}', parsedArgs.equipoId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
byEquipo.get = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: byEquipo.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
byEquipo.head = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: byEquipo.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
    const byEquipoForm = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: byEquipo.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
        byEquipoForm.get = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: byEquipo.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::byEquipo
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:94
 * @route '/inventario/evidencias/equipo/{equipoId}'
 */
        byEquipoForm.head = (args: { equipoId: string | number } | [equipoId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: byEquipo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    byEquipo.form = byEquipoForm
/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::destroy
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:103
 * @route '/inventario/evidencias/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/evidencias/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::destroy
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:103
 * @route '/inventario/evidencias/{id}'
 */
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EvidenciaController::destroy
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:103
 * @route '/inventario/evidencias/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::destroy
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:103
 * @route '/inventario/evidencias/{id}'
 */
    const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EvidenciaController::destroy
 * @see app/Http/Controllers/Inventario/EvidenciaController.php:103
 * @route '/inventario/evidencias/{id}'
 */
        destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const evidencias = {
    store: Object.assign(store, store),
byEquipo: Object.assign(byEquipo, byEquipo),
destroy: Object.assign(destroy, destroy),
}

export default evidencias