import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
export const form = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: form.url(args, options),
    method: 'get',
})

form.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/{asignacion}/devolver',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
form.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { asignacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: typeof args.asignacion === 'object'
                ? args.asignacion.id
                : args.asignacion,
                }

    return form.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
form.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: form.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
form.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: form.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
    const formForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: form.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        formForm.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: form.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::form
 * @see app/Http/Controllers/Inventario/AsignacionController.php:119
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        formForm.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: form.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    form.form = formForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:138
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
export const store = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/asignaciones/{asignacion}/devolver',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:138
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
store.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { asignacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: typeof args.asignacion === 'object'
                ? args.asignacion.id
                : args.asignacion,
                }

    return store.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:138
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
store.post = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:138
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
    const storeForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:138
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        storeForm.post = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const devolver = {
    form: Object.assign(form, form),
store: Object.assign(store, store),
}

export default devolver