import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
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
* @see \App\Http\Controllers\NotificacionController::marcarTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
export const marcarTodas = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: marcarTodas.url(options),
    method: 'post',
})

marcarTodas.definition = {
    methods: ["post"],
    url: '/notificaciones/leer-todas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NotificacionController::marcarTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
marcarTodas.url = (options?: RouteQueryOptions) => {
    return marcarTodas.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\NotificacionController::marcarTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
marcarTodas.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: marcarTodas.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\NotificacionController::marcarTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
    const marcarTodasForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: marcarTodas.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NotificacionController::marcarTodas
 * @see app/Http/Controllers/NotificacionController.php:42
 * @route '/notificaciones/leer-todas'
 */
        marcarTodasForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: marcarTodas.url(options),
            method: 'post',
        })
    
    marcarTodas.form = marcarTodasForm
/**
* @see \App\Http\Controllers\NotificacionController::marcarLeida
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
export const marcarLeida = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: marcarLeida.url(args, options),
    method: 'post',
})

marcarLeida.definition = {
    methods: ["post"],
    url: '/notificaciones/{notificacion}/leer',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\NotificacionController::marcarLeida
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
marcarLeida.url = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return marcarLeida.definition.url
            .replace('{notificacion}', parsedArgs.notificacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\NotificacionController::marcarLeida
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
marcarLeida.post = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: marcarLeida.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\NotificacionController::marcarLeida
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
    const marcarLeidaForm = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: marcarLeida.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\NotificacionController::marcarLeida
 * @see app/Http/Controllers/NotificacionController.php:35
 * @route '/notificaciones/{notificacion}/leer'
 */
        marcarLeidaForm.post = (args: { notificacion: string | number } | [notificacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: marcarLeida.url(args, options),
            method: 'post',
        })
    
    marcarLeida.form = marcarLeidaForm
const NotificacionController = { index, marcarTodas, marcarLeida }

export default NotificacionController