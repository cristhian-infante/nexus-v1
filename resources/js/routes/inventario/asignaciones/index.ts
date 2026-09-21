import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import devolver from './devolver'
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
* @see \App\Http\Controllers\Inventario\AsignacionController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
export const cambiarEstado = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/asignaciones/{asignacion}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
cambiarEstado.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return cambiarEstado.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
cambiarEstado.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AsignacionController.php:0
 * @route '/inventario/asignaciones/{asignacion}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
 * @see app/Http/Controllers/Inventario/AsignacionController.php:186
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
 * @see app/Http/Controllers/Inventario/AsignacionController.php:186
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
 * @see app/Http/Controllers/Inventario/AsignacionController.php:186
 * @route '/inventario/asignaciones/{asignacion}'
 */
destroy.delete = (args: { asignacion: number | { id: number } } | [asignacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::destroy
 * @see app/Http/Controllers/Inventario/AsignacionController.php:186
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
 * @see app/Http/Controllers/Inventario/AsignacionController.php:186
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
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
export const verificarActiva = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verificarActiva.url(args, options),
    method: 'get',
})

verificarActiva.definition = {
    methods: ["get","head"],
    url: '/inventario/asignaciones/verificar-activa/{personaId}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarActiva.url = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return verificarActiva.definition.url
            .replace('{personaId}', parsedArgs.personaId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarActiva.get = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: verificarActiva.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
verificarActiva.head = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: verificarActiva.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
    const verificarActivaForm = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: verificarActiva.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
        verificarActivaForm.get = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verificarActiva.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::verificarActiva
 * @see app/Http/Controllers/Inventario/AsignacionController.php:158
 * @route '/inventario/asignaciones/verificar-activa/{personaId}'
 */
        verificarActivaForm.head = (args: { personaId: string | number } | [personaId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: verificarActiva.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    verificarActiva.form = verificarActivaForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restaurar
 * @see app/Http/Controllers/Inventario/AsignacionController.php:198
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
export const restaurar = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/asignaciones/{asignacion}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restaurar
 * @see app/Http/Controllers/Inventario/AsignacionController.php:198
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
restaurar.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return restaurar.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::restaurar
 * @see app/Http/Controllers/Inventario/AsignacionController.php:198
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
restaurar.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::restaurar
 * @see app/Http/Controllers/Inventario/AsignacionController.php:198
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
    const restaurarForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::restaurar
 * @see app/Http/Controllers/Inventario/AsignacionController.php:198
 * @route '/inventario/asignaciones/{asignacion}/restaurar'
 */
        restaurarForm.patch = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: restaurar.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    restaurar.form = restaurarForm
/**
* @see \App\Http\Controllers\Inventario\AsignacionController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:211
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/inventario/asignaciones/{asignacion}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:211
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return eliminarDefinitivo.definition.url
            .replace('{asignacion}', parsedArgs.asignacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AsignacionController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:211
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AsignacionController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:211
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AsignacionController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AsignacionController.php:211
 * @route '/inventario/asignaciones/{asignacion}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { asignacion: string | number } | [asignacion: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const asignaciones = {
    trashed: Object.assign(trashed, trashed),
devolver: Object.assign(devolver, devolver),
asignarEquipo: Object.assign(asignarEquipo, asignarEquipo),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
verificarActiva: Object.assign(verificarActiva, verificarActiva),
restaurar: Object.assign(restaurar, restaurar),
eliminarDefinitivo: Object.assign(eliminarDefinitivo, eliminarDefinitivo),
}

export default asignaciones