import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/solicitudes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::index
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:30
 * @route '/soporte/solicitudes'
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
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/soporte/solicitudes/nueva',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::create
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:35
 * @route '/soporte/solicitudes/nueva'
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
* @see \App\Http\Controllers\Solicitudes\SolicitudController::store
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:42
 * @route '/soporte/solicitudes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::store
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:42
 * @route '/soporte/solicitudes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::store
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:42
 * @route '/soporte/solicitudes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::store
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:42
 * @route '/soporte/solicitudes'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::store
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:42
 * @route '/soporte/solicitudes'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
export const show = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/soporte/solicitudes/{solicitud}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
show.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return show.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
show.get = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
show.head = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
    const showForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
        showForm.get = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::show
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:56
 * @route '/soporte/solicitudes/{solicitud}'
 */
        showForm.head = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Solicitudes\SolicitudController::aprobar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:67
 * @route '/soporte/solicitudes/{solicitud}/aprobar'
 */
export const aprobar = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

aprobar.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/aprobar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::aprobar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:67
 * @route '/soporte/solicitudes/{solicitud}/aprobar'
 */
aprobar.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return aprobar.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::aprobar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:67
 * @route '/soporte/solicitudes/{solicitud}/aprobar'
 */
aprobar.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::aprobar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:67
 * @route '/soporte/solicitudes/{solicitud}/aprobar'
 */
    const aprobarForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: aprobar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::aprobar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:67
 * @route '/soporte/solicitudes/{solicitud}/aprobar'
 */
        aprobarForm.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: aprobar.url(args, options),
            method: 'post',
        })
    
    aprobar.form = aprobarForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::rechazar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:77
 * @route '/soporte/solicitudes/{solicitud}/rechazar'
 */
export const rechazar = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rechazar.url(args, options),
    method: 'post',
})

rechazar.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/rechazar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::rechazar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:77
 * @route '/soporte/solicitudes/{solicitud}/rechazar'
 */
rechazar.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return rechazar.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::rechazar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:77
 * @route '/soporte/solicitudes/{solicitud}/rechazar'
 */
rechazar.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rechazar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::rechazar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:77
 * @route '/soporte/solicitudes/{solicitud}/rechazar'
 */
    const rechazarForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rechazar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::rechazar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:77
 * @route '/soporte/solicitudes/{solicitud}/rechazar'
 */
        rechazarForm.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rechazar.url(args, options),
            method: 'post',
        })
    
    rechazar.form = rechazarForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::cancelar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:90
 * @route '/soporte/solicitudes/{solicitud}/cancelar'
 */
export const cancelar = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancelar.url(args, options),
    method: 'post',
})

cancelar.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/cancelar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::cancelar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:90
 * @route '/soporte/solicitudes/{solicitud}/cancelar'
 */
cancelar.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return cancelar.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::cancelar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:90
 * @route '/soporte/solicitudes/{solicitud}/cancelar'
 */
cancelar.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancelar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::cancelar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:90
 * @route '/soporte/solicitudes/{solicitud}/cancelar'
 */
    const cancelarForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancelar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::cancelar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:90
 * @route '/soporte/solicitudes/{solicitud}/cancelar'
 */
        cancelarForm.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancelar.url(args, options),
            method: 'post',
        })
    
    cancelar.form = cancelarForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::tomar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:104
 * @route '/soporte/solicitudes/{solicitud}/tomar'
 */
export const tomar = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tomar.url(args, options),
    method: 'post',
})

tomar.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/tomar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::tomar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:104
 * @route '/soporte/solicitudes/{solicitud}/tomar'
 */
tomar.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return tomar.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::tomar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:104
 * @route '/soporte/solicitudes/{solicitud}/tomar'
 */
tomar.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tomar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::tomar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:104
 * @route '/soporte/solicitudes/{solicitud}/tomar'
 */
    const tomarForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tomar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::tomar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:104
 * @route '/soporte/solicitudes/{solicitud}/tomar'
 */
        tomarForm.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tomar.url(args, options),
            method: 'post',
        })
    
    tomar.form = tomarForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::completar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:117
 * @route '/soporte/solicitudes/{solicitud}/completar'
 */
export const completar = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: completar.url(args, options),
    method: 'post',
})

completar.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/completar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::completar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:117
 * @route '/soporte/solicitudes/{solicitud}/completar'
 */
completar.url = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitud: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { solicitud: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    solicitud: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitud: typeof args.solicitud === 'object'
                ? args.solicitud.id
                : args.solicitud,
                }

    return completar.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::completar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:117
 * @route '/soporte/solicitudes/{solicitud}/completar'
 */
completar.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: completar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::completar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:117
 * @route '/soporte/solicitudes/{solicitud}/completar'
 */
    const completarForm = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: completar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::completar
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:117
 * @route '/soporte/solicitudes/{solicitud}/completar'
 */
        completarForm.post = (args: { solicitud: number | { id: number } } | [solicitud: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: completar.url(args, options),
            method: 'post',
        })
    
    completar.form = completarForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
export const vincularAsignacion = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: vincularAsignacion.url(args, options),
    method: 'post',
})

vincularAsignacion.definition = {
    methods: ["post"],
    url: '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
vincularAsignacion.url = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions) => {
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

    return vincularAsignacion.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
vincularAsignacion.post = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: vincularAsignacion.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
    const vincularAsignacionForm = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: vincularAsignacion.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::vincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:127
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
        vincularAsignacionForm.post = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: vincularAsignacion.url(args, options),
            method: 'post',
        })
    
    vincularAsignacion.form = vincularAsignacionForm
/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
export const desvincularAsignacion = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: desvincularAsignacion.url(args, options),
    method: 'delete',
})

desvincularAsignacion.definition = {
    methods: ["delete"],
    url: '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
desvincularAsignacion.url = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions) => {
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

    return desvincularAsignacion.definition.url
            .replace('{solicitud}', parsedArgs.solicitud.toString())
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
desvincularAsignacion.delete = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: desvincularAsignacion.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
    const desvincularAsignacionForm = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: desvincularAsignacion.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Solicitudes\SolicitudController::desvincularAsignacion
 * @see app/Http/Controllers/Solicitudes/SolicitudController.php:137
 * @route '/soporte/solicitudes/{solicitud}/asignaciones/{asignacion}'
 */
        desvincularAsignacionForm.delete = (args: { solicitud: number | { id: number }, asignacion: number | { id: number } } | [solicitud: number | { id: number }, asignacion: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: desvincularAsignacion.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    desvincularAsignacion.form = desvincularAsignacionForm
const SolicitudController = { index, create, store, show, aprobar, rechazar, cancelar, tomar, completar, vincularAsignacion, desvincularAsignacion }

export default SolicitudController