import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
export const store = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/equipos/{equipo}/configuraciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
store.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return store.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
store.post = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
    const storeForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
        storeForm.post = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:288
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
export const update = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/inventario/equipos/{equipo}/configuraciones',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:288
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
update.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return update.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:288
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
update.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:288
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
    const updateForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:288
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
        updateForm.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const configuraciones = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
}

export default configuraciones