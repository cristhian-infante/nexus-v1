import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import adjuntos from './adjuntos'
/**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/tickets',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\TicketController::index
 * @see app/Http/Controllers/Tickets/TicketController.php:37
 * @route '/soporte/tickets'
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
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/soporte/tickets/nuevo',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\TicketController::create
 * @see app/Http/Controllers/Tickets/TicketController.php:44
 * @route '/soporte/tickets/nuevo'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
export const equipos = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: equipos.url(options),
    method: 'get',
})

equipos.definition = {
    methods: ["get","head"],
    url: '/soporte/tickets/equipos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
equipos.url = (options?: RouteQueryOptions) => {
    return equipos.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
equipos.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: equipos.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
equipos.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: equipos.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
    const equiposForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: equipos.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
        equiposForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: equipos.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\TicketController::equipos
 * @see app/Http/Controllers/Tickets/TicketController.php:61
 * @route '/soporte/tickets/equipos'
 */
        equiposForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: equipos.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    equipos.form = equiposForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::store
 * @see app/Http/Controllers/Tickets/TicketController.php:97
 * @route '/soporte/tickets'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/tickets',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::store
 * @see app/Http/Controllers/Tickets/TicketController.php:97
 * @route '/soporte/tickets'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::store
 * @see app/Http/Controllers/Tickets/TicketController.php:97
 * @route '/soporte/tickets'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::store
 * @see app/Http/Controllers/Tickets/TicketController.php:97
 * @route '/soporte/tickets'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::store
 * @see app/Http/Controllers/Tickets/TicketController.php:97
 * @route '/soporte/tickets'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
export const show = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/soporte/tickets/{ticket}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
show.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return show.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
show.get = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
show.head = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
    const showForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
        showForm.get = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\TicketController::show
 * @see app/Http/Controllers/Tickets/TicketController.php:51
 * @route '/soporte/tickets/{ticket}'
 */
        showForm.head = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::update
 * @see app/Http/Controllers/Tickets/TicketController.php:112
 * @route '/soporte/tickets/{ticket}'
 */
export const update = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/soporte/tickets/{ticket}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::update
 * @see app/Http/Controllers/Tickets/TicketController.php:112
 * @route '/soporte/tickets/{ticket}'
 */
update.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return update.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::update
 * @see app/Http/Controllers/Tickets/TicketController.php:112
 * @route '/soporte/tickets/{ticket}'
 */
update.patch = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::update
 * @see app/Http/Controllers/Tickets/TicketController.php:112
 * @route '/soporte/tickets/{ticket}'
 */
    const updateForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::update
 * @see app/Http/Controllers/Tickets/TicketController.php:112
 * @route '/soporte/tickets/{ticket}'
 */
        updateForm.patch = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::tomar
 * @see app/Http/Controllers/Tickets/TicketController.php:131
 * @route '/soporte/tickets/{ticket}/tomar'
 */
export const tomar = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tomar.url(args, options),
    method: 'post',
})

tomar.definition = {
    methods: ["post"],
    url: '/soporte/tickets/{ticket}/tomar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::tomar
 * @see app/Http/Controllers/Tickets/TicketController.php:131
 * @route '/soporte/tickets/{ticket}/tomar'
 */
tomar.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return tomar.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::tomar
 * @see app/Http/Controllers/Tickets/TicketController.php:131
 * @route '/soporte/tickets/{ticket}/tomar'
 */
tomar.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tomar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::tomar
 * @see app/Http/Controllers/Tickets/TicketController.php:131
 * @route '/soporte/tickets/{ticket}/tomar'
 */
    const tomarForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tomar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::tomar
 * @see app/Http/Controllers/Tickets/TicketController.php:131
 * @route '/soporte/tickets/{ticket}/tomar'
 */
        tomarForm.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tomar.url(args, options),
            method: 'post',
        })
    
    tomar.form = tomarForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::asignar
 * @see app/Http/Controllers/Tickets/TicketController.php:121
 * @route '/soporte/tickets/{ticket}/asignar'
 */
export const asignar = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignar.url(args, options),
    method: 'post',
})

asignar.definition = {
    methods: ["post"],
    url: '/soporte/tickets/{ticket}/asignar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::asignar
 * @see app/Http/Controllers/Tickets/TicketController.php:121
 * @route '/soporte/tickets/{ticket}/asignar'
 */
asignar.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return asignar.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::asignar
 * @see app/Http/Controllers/Tickets/TicketController.php:121
 * @route '/soporte/tickets/{ticket}/asignar'
 */
asignar.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::asignar
 * @see app/Http/Controllers/Tickets/TicketController.php:121
 * @route '/soporte/tickets/{ticket}/asignar'
 */
    const asignarForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: asignar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::asignar
 * @see app/Http/Controllers/Tickets/TicketController.php:121
 * @route '/soporte/tickets/{ticket}/asignar'
 */
        asignarForm.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: asignar.url(args, options),
            method: 'post',
        })
    
    asignar.form = asignarForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::comentar
 * @see app/Http/Controllers/Tickets/TicketController.php:140
 * @route '/soporte/tickets/{ticket}/comentarios'
 */
export const comentar = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: comentar.url(args, options),
    method: 'post',
})

comentar.definition = {
    methods: ["post"],
    url: '/soporte/tickets/{ticket}/comentarios',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::comentar
 * @see app/Http/Controllers/Tickets/TicketController.php:140
 * @route '/soporte/tickets/{ticket}/comentarios'
 */
comentar.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return comentar.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::comentar
 * @see app/Http/Controllers/Tickets/TicketController.php:140
 * @route '/soporte/tickets/{ticket}/comentarios'
 */
comentar.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: comentar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::comentar
 * @see app/Http/Controllers/Tickets/TicketController.php:140
 * @route '/soporte/tickets/{ticket}/comentarios'
 */
    const comentarForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: comentar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::comentar
 * @see app/Http/Controllers/Tickets/TicketController.php:140
 * @route '/soporte/tickets/{ticket}/comentarios'
 */
        comentarForm.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: comentar.url(args, options),
            method: 'post',
        })
    
    comentar.form = comentarForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::confirmar
 * @see app/Http/Controllers/Tickets/TicketController.php:154
 * @route '/soporte/tickets/{ticket}/confirmar'
 */
export const confirmar = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmar.url(args, options),
    method: 'post',
})

confirmar.definition = {
    methods: ["post"],
    url: '/soporte/tickets/{ticket}/confirmar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::confirmar
 * @see app/Http/Controllers/Tickets/TicketController.php:154
 * @route '/soporte/tickets/{ticket}/confirmar'
 */
confirmar.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return confirmar.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::confirmar
 * @see app/Http/Controllers/Tickets/TicketController.php:154
 * @route '/soporte/tickets/{ticket}/confirmar'
 */
confirmar.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::confirmar
 * @see app/Http/Controllers/Tickets/TicketController.php:154
 * @route '/soporte/tickets/{ticket}/confirmar'
 */
    const confirmarForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: confirmar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::confirmar
 * @see app/Http/Controllers/Tickets/TicketController.php:154
 * @route '/soporte/tickets/{ticket}/confirmar'
 */
        confirmarForm.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: confirmar.url(args, options),
            method: 'post',
        })
    
    confirmar.form = confirmarForm
/**
* @see \App\Http\Controllers\Tickets\TicketController::reabrir
 * @see app/Http/Controllers/Tickets/TicketController.php:163
 * @route '/soporte/tickets/{ticket}/reabrir'
 */
export const reabrir = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reabrir.url(args, options),
    method: 'post',
})

reabrir.definition = {
    methods: ["post"],
    url: '/soporte/tickets/{ticket}/reabrir',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\TicketController::reabrir
 * @see app/Http/Controllers/Tickets/TicketController.php:163
 * @route '/soporte/tickets/{ticket}/reabrir'
 */
reabrir.url = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { ticket: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { ticket: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    ticket: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        ticket: typeof args.ticket === 'object'
                ? args.ticket.id
                : args.ticket,
                }

    return reabrir.definition.url
            .replace('{ticket}', parsedArgs.ticket.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\TicketController::reabrir
 * @see app/Http/Controllers/Tickets/TicketController.php:163
 * @route '/soporte/tickets/{ticket}/reabrir'
 */
reabrir.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reabrir.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\TicketController::reabrir
 * @see app/Http/Controllers/Tickets/TicketController.php:163
 * @route '/soporte/tickets/{ticket}/reabrir'
 */
    const reabrirForm = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reabrir.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\TicketController::reabrir
 * @see app/Http/Controllers/Tickets/TicketController.php:163
 * @route '/soporte/tickets/{ticket}/reabrir'
 */
        reabrirForm.post = (args: { ticket: number | { id: number } } | [ticket: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reabrir.url(args, options),
            method: 'post',
        })
    
    reabrir.form = reabrirForm
const tickets = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
equipos: Object.assign(equipos, equipos),
store: Object.assign(store, store),
show: Object.assign(show, show),
update: Object.assign(update, update),
tomar: Object.assign(tomar, tomar),
asignar: Object.assign(asignar, asignar),
comentar: Object.assign(comentar, comentar),
confirmar: Object.assign(confirmar, confirmar),
reabrir: Object.assign(reabrir, reabrir),
adjuntos: Object.assign(adjuntos, adjuntos),
}

export default tickets