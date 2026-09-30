import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/modulos-siga',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::store
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
export const update = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/modulos-siga/{modulo}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
update.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return update.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
update.put = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::update
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
    const updateForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
        updateForm.put = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
export const cambiarEstado = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
cambiarEstado.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return cambiarEstado.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
cambiarEstado.patch = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::cambiarEstado
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
export const destroy = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/modulos-siga/{modulo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
destroy.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return destroy.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
destroy.delete = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroy
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
    const destroyForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
        destroyForm.delete = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const modulos = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
destroy: Object.assign(destroy, destroy),
}

export default modulos