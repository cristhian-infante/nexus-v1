import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
export const show = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/soporte/tickets/{ticket}/adjuntos/{adjunto}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
show.url = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                    adjunto: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                                adjunto: typeof args.adjunto === 'object'
                ? args.adjunto.id
                : args.adjunto,
                }

    return show.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace('{adjunto}', parsedArgs.adjunto.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
show.get = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
show.head = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
    const showForm = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
        showForm.get = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:71
 * @route '/soporte/tickets/{ticket}/adjuntos/{adjunto}'
 */
        showForm.head = (args: { ticket: number | { id: number }, adjunto: number | { id: number } } | [ticket: number | { id: number }, adjunto: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const adjuntos = {
    show: Object.assign(show, show),
}

export default adjuntos