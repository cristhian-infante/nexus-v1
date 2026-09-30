import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/aplicaciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
export const update = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
update.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return update.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
update.put = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
    const updateForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
        updateForm.put = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
export const cambiarEstado = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
cambiarEstado.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return cambiarEstado.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
cambiarEstado.patch = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cambiarEstado.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    cambiarEstado.form = cambiarEstadoForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
export const destroy = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
destroy.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return destroy.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
destroy.delete = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
    const destroyForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
        destroyForm.delete = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const aplicaciones = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
destroy: Object.assign(destroy, destroy),
}

export default aplicaciones