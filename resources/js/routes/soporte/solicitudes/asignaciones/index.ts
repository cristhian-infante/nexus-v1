import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
export const vincular = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: vincular.url(args, options),
    method: 'post',
})

vincular.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
vincular.url = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                    asignacion: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                                asignacion: typeof args.asignacion === 'object'
                ? args.asignacion.id
                : args.asignacion,
                }

    return vincular.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
vincular.post = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: vincular.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
    const vincularForm = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: vincular.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
        vincularForm.post = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: vincular.url(args, options),
            method: 'post',
        })
    
    vincular.form = vincularForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
export const desvincular = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: desvincular.url(args, options),
    method: 'delete',
})

desvincular.definition = {
    methods: ["delete"],
    url: '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
desvincular.url = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                    asignacion: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                                asignacion: typeof args.asignacion === 'object'
                ? args.asignacion.id
                : args.asignacion,
                }

    return desvincular.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
desvincular.delete = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: desvincular.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
    const desvincularForm = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: desvincular.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincular
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
        desvincularForm.delete = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: desvincular.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    desvincular.form = desvincularForm
const asignaciones = {
    vincular: Object.assign(vincular, vincular),
desvincular: Object.assign(desvincular, desvincular),
}

export default asignaciones