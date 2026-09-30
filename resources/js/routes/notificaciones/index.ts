import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/notificaciones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\NotificacionController::index
 * @see app/Http/Controllers/NotificacionController.php:16
 * @route '/notificaciones'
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
* @see \App\Http\Controllers\NotificacionController::leerTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
export const leerTodas = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: leerTodas.url(options),
    method: 'post',
})

leerTodas.definition = {
    methods: ["post"],
    url: '/notificaciones/leer-todas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NotificacionController::leerTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
leerTodas.url = (options?: RouteQueryOptions) => {
    return leerTodas.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NotificacionController::leerTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
leerTodas.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: leerTodas.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\NotificacionController::leerTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
    const leerTodasForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: leerTodas.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NotificacionController::leerTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
        leerTodasForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: leerTodas.url(options),
            method: 'post',
        })
    
    leerTodas.form = leerTodasForm
/**
* @see \App\Http\Controllers\NotificacionController::leer
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
export const leer = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: leer.url(args, options),
    method: 'post',
})

leer.definition = {
    methods: ["post"],
    url: '/notificaciones/{notificacion}/leer',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NotificacionController::leer
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
leer.url = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { notificacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    notificacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        notificacion: args.notificacion,
                }

    return leer.definition.url
            .replace('{notificacion}', parsedArgs.notificacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NotificacionController::leer
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
leer.post = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: leer.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\NotificacionController::leer
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
    const leerForm = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: leer.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NotificacionController::leer
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
        leerForm.post = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: leer.url(args, options),
            method: 'post',
        })
    
    leer.form = leerForm
const notificaciones = {
    index: Object.assign(index, index),
leerTodas: Object.assign(leerTodas, leerTodas),
leer: Object.assign(leer, leer),
}

export default notificaciones