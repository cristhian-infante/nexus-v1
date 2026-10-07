import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::trashed
 * @see app/Http/Controllers/Inventario/AsignacionController.php:83
 * @route '/inventario/asignaciones/papelera'
 */
        trashedForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    trashed.form = trashedForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
export const formularioDevolucion = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: formularioDevolucion.url(args, options),
    method: 'get',
})

formularioDevolucion.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/{asignacion}/devolver',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
formularioDevolucion.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return formularioDevolucion.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
formularioDevolucion.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: formularioDevolucion.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
formularioDevolucion.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: formularioDevolucion.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
    const formularioDevolucionForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: formularioDevolucion.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        formularioDevolucionForm.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: formularioDevolucion.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::formularioDevolucion
 * @see app/Http/Controllers/Inventario/AsignacionController.php:121
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        formularioDevolucionForm.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: formularioDevolucion.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    formularioDevolucion.form = formularioDevolucionForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::devolver
 * @see app/Http/Controllers/Inventario/AsignacionController.php:140
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
export const devolver = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: devolver.url(args, options),
    method: 'post',
})

devolver.definition = {
    methods: ["post"],
    url: '/inventario/asignaciones/{asignacion}/devolver',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::devolver
 * @see app/Http/Controllers/Inventario/AsignacionController.php:140
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
devolver.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return devolver.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::devolver
 * @see app/Http/Controllers/Inventario/AsignacionController.php:140
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
devolver.post = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: devolver.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::devolver
 * @see app/Http/Controllers/Inventario/AsignacionController.php:140
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
    const devolverForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: devolver.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::devolver
 * @see app/Http/Controllers/Inventario/AsignacionController.php:140
 * @route '/inventario/asignaciones/{asignacion}/devolver'
 */
        devolverForm.post = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: devolver.url(args, options),
            method: 'post',
        })
    
    devolver.form = devolverForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::asignarEquipo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:95
 * @route '/inventario/asignaciones/asignar-equipo'
 */
export const asignarEquipo = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignarEquipo.url(options),
    method: 'post',
})

asignarEquipo.definition = {
    methods: ["post"],
    url: '/inventario/asignaciones/asignar-equipo',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::asignarEquipo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:95
 * @route '/inventario/asignaciones/asignar-equipo'
 */
asignarEquipo.url = (options?: RouteQueryOptions) => {
    return asignarEquipo.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::asignarEquipo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:95
 * @route '/inventario/asignaciones/asignar-equipo'
 */
asignarEquipo.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignarEquipo.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::asignarEquipo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:95
 * @route '/inventario/asignaciones/asignar-equipo'
 */
    const asignarEquipoForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: asignarEquipo.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::asignarEquipo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:95
 * @route '/inventario/asignaciones/asignar-equipo'
 */
        asignarEquipoForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: asignarEquipo.url(options),
            method: 'post',
        })
    
    asignarEquipo.form = asignarEquipoForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::toggleStatus
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
export const toggleStatus = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

toggleStatus.definition = {
    methods: ["patch"],
    url: '/inventario/asignaciones/{asignacion}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::toggleStatus
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
toggleStatus.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: args.asignacion,
                }

    return toggleStatus.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::toggleStatus
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
toggleStatus.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::toggleStatus
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
    const toggleStatusForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::toggleStatus
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
        toggleStatusForm.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleStatus.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleStatus.form = toggleStatusForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::index
 * @see app/Http/Controllers/Inventario/AsignacionController.php:41
 * @route '/inventario/asignaciones'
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
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::create
 * @see app/Http/Controllers/Inventario/AsignacionController.php:50
 * @route '/inventario/asignaciones/create'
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
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/asignaciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::store
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
export const show = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/{asignacion}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
show.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
show.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
show.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
    const showForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
        showForm.get = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::show
 * @see app/Http/Controllers/Inventario/AsignacionController.php:55
 * @route '/inventario/asignaciones/{asignacion}'
 */
        showForm.head = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
export const edit = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/{asignacion}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
edit.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: args.asignacion,
                }

    return edit.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
edit.get = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
edit.head = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
    const editForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
        editForm.get = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::edit
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/edit'
 */
        editForm.head = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
export const update = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/asignaciones/{asignacion}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
update.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: args.asignacion,
                }

    return update.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
update.put = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
update.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
    const updateForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
        updateForm.put = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::update
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}'
 */
        updateForm.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:193
 * @route '/inventario/asignaciones/{asignacion}'
 */
export const destroy = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/asignaciones/{asignacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:193
 * @route '/inventario/asignaciones/{asignacion}'
 */
destroy.url = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:193
 * @route '/inventario/asignaciones/{asignacion}'
 */
destroy.delete = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:193
 * @route '/inventario/asignaciones/{asignacion}'
 */
    const destroyForm = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:193
 * @route '/inventario/asignaciones/{asignacion}'
 */
        destroyForm.delete = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
export const verificarAsignacionActiva = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verificarAsignacionActiva.url(args, options),
    method: 'get',
})

verificarAsignacionActiva.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/verificar-activa/{personaId}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarAsignacionActiva.url = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { personaId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    personaId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        personaId: args.personaId,
                }

    return verificarAsignacionActiva.definition.url
            .replace('{personaId}', parsedArgs.personaId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarAsignacionActiva.get = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verificarAsignacionActiva.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarAsignacionActiva.head = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: verificarAsignacionActiva.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
    const verificarAsignacionActivaForm = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: verificarAsignacionActiva.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
        verificarAsignacionActivaForm.get = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verificarAsignacionActiva.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarAsignacionActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:161
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
        verificarAsignacionActivaForm.head = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verificarAsignacionActiva.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    verificarAsignacionActiva.form = verificarAsignacionActivaForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restore
 * @see app/Http/Controllers/Inventario/AsignacionController.php:205
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
export const restore = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

restore.definition = {
    methods: ["patch"],
    url: '/inventario/asignaciones/{asignacion}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restore
 * @see app/Http/Controllers/Inventario/AsignacionController.php:205
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
restore.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: args.asignacion,
                }

    return restore.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restore
 * @see app/Http/Controllers/Inventario/AsignacionController.php:205
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
restore.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::restore
 * @see app/Http/Controllers/Inventario/AsignacionController.php:205
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
    const restoreForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::restore
 * @see app/Http/Controllers/Inventario/AsignacionController.php:205
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
        restoreForm.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: restore.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    restore.form = restoreForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::forceDelete
 * @see app/Http/Controllers/Inventario/AsignacionController.php:218
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
export const forceDelete = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

forceDelete.definition = {
    methods: ["delete"],
    url: '/inventario/asignaciones/{asignacion}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::forceDelete
 * @see app/Http/Controllers/Inventario/AsignacionController.php:218
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
forceDelete.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { asignacion: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    asignacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        asignacion: args.asignacion,
                }

    return forceDelete.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::forceDelete
 * @see app/Http/Controllers/Inventario/AsignacionController.php:218
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
forceDelete.delete = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::forceDelete
 * @see app/Http/Controllers/Inventario/AsignacionController.php:218
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
    const forceDeleteForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::forceDelete
 * @see app/Http/Controllers/Inventario/AsignacionController.php:218
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
        forceDeleteForm.delete = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    forceDelete.form = forceDeleteForm
const AsignacionController = { trashed, formularioDevolucion, devolver, asignarEquipo, toggleStatus, index, create, store, show, edit, update, destroy, verificarAsignacionActiva, restore, forceDelete }

export default AsignacionController