import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:34
 * @route '/operaciones/vacaciones'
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
export const mias = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mias.url(options),
    method: 'get',
})

mias.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/mias',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
mias.url = (options?: RouteQueryOptions) => {
    return mias.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
mias.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mias.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
mias.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mias.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
    const miasForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mias.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
        miasForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mias.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::mias
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:43
 * @route '/operaciones/vacaciones/mias'
 */
        miasForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mias.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mias.form = miasForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:48
 * @route '/operaciones/vacaciones'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:48
 * @route '/operaciones/vacaciones'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:48
 * @route '/operaciones/vacaciones'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:48
 * @route '/operaciones/vacaciones'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:48
 * @route '/operaciones/vacaciones'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
export const show = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/{vacacion}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
show.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return show.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
show.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
show.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
    const showForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
        showForm.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:59
 * @route '/operaciones/vacaciones/{vacacion}'
 */
        showForm.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:66
 * @route '/operaciones/vacaciones/{vacacion}'
 */
export const update = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/operaciones/vacaciones/{vacacion}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:66
 * @route '/operaciones/vacaciones/{vacacion}'
 */
update.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return update.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:66
 * @route '/operaciones/vacaciones/{vacacion}'
 */
update.put = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:66
 * @route '/operaciones/vacaciones/{vacacion}'
 */
    const updateForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:66
 * @route '/operaciones/vacaciones/{vacacion}'
 */
        updateForm.put = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:152
 * @route '/operaciones/vacaciones/{vacacion}'
 */
export const destroy = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/operaciones/vacaciones/{vacacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:152
 * @route '/operaciones/vacaciones/{vacacion}'
 */
destroy.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return destroy.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:152
 * @route '/operaciones/vacaciones/{vacacion}'
 */
destroy.delete = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:152
 * @route '/operaciones/vacaciones/{vacacion}'
 */
    const destroyForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:152
 * @route '/operaciones/vacaciones/{vacacion}'
 */
        destroyForm.delete = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::subirFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
export const subirFormato = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subirFormato.url(args, options),
    method: 'post',
})

subirFormato.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/formato',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subirFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
subirFormato.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return subirFormato.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subirFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
subirFormato.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subirFormato.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subirFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
    const subirFormatoForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: subirFormato.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subirFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        subirFormatoForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: subirFormato.url(args, options),
            method: 'post',
        })
    
    subirFormato.form = subirFormatoForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
export const descargarFormato = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargarFormato.url(args, options),
    method: 'get',
})

descargarFormato.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/{vacacion}/formato',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargarFormato.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return descargarFormato.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargarFormato.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargarFormato.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargarFormato.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: descargarFormato.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
    const descargarFormatoForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: descargarFormato.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        descargarFormatoForm.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargarFormato.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargarFormato
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        descargarFormatoForm.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargarFormato.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    descargarFormato.form = descargarFormatoForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::aprobar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:87
 * @route '/operaciones/vacaciones/{vacacion}/aprobar'
 */
export const aprobar = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

aprobar.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/aprobar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::aprobar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:87
 * @route '/operaciones/vacaciones/{vacacion}/aprobar'
 */
aprobar.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return aprobar.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::aprobar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:87
 * @route '/operaciones/vacaciones/{vacacion}/aprobar'
 */
aprobar.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::aprobar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:87
 * @route '/operaciones/vacaciones/{vacacion}/aprobar'
 */
    const aprobarForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: aprobar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::aprobar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:87
 * @route '/operaciones/vacaciones/{vacacion}/aprobar'
 */
        aprobarForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: aprobar.url(args, options),
            method: 'post',
        })
    
    aprobar.form = aprobarForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::observar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:97
 * @route '/operaciones/vacaciones/{vacacion}/observar'
 */
export const observar = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: observar.url(args, options),
    method: 'post',
})

observar.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/observar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::observar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:97
 * @route '/operaciones/vacaciones/{vacacion}/observar'
 */
observar.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return observar.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::observar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:97
 * @route '/operaciones/vacaciones/{vacacion}/observar'
 */
observar.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: observar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::observar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:97
 * @route '/operaciones/vacaciones/{vacacion}/observar'
 */
    const observarForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: observar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::observar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:97
 * @route '/operaciones/vacaciones/{vacacion}/observar'
 */
        observarForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: observar.url(args, options),
            method: 'post',
        })
    
    observar.form = observarForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::anular
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:107
 * @route '/operaciones/vacaciones/{vacacion}/anular'
 */
export const anular = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anular.url(args, options),
    method: 'post',
})

anular.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/anular',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::anular
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:107
 * @route '/operaciones/vacaciones/{vacacion}/anular'
 */
anular.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return anular.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::anular
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:107
 * @route '/operaciones/vacaciones/{vacacion}/anular'
 */
anular.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anular.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::anular
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:107
 * @route '/operaciones/vacaciones/{vacacion}/anular'
 */
    const anularForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: anular.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::anular
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:107
 * @route '/operaciones/vacaciones/{vacacion}/anular'
 */
        anularForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: anular.url(args, options),
            method: 'post',
        })
    
    anular.form = anularForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::liquidar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:117
 * @route '/operaciones/vacaciones/{vacacion}/liquidar'
 */
export const liquidar = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: liquidar.url(args, options),
    method: 'post',
})

liquidar.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/liquidar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::liquidar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:117
 * @route '/operaciones/vacaciones/{vacacion}/liquidar'
 */
liquidar.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return liquidar.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::liquidar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:117
 * @route '/operaciones/vacaciones/{vacacion}/liquidar'
 */
liquidar.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: liquidar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::liquidar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:117
 * @route '/operaciones/vacaciones/{vacacion}/liquidar'
 */
    const liquidarForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: liquidar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::liquidar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:117
 * @route '/operaciones/vacaciones/{vacacion}/liquidar'
 */
        liquidarForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: liquidar.url(args, options),
            method: 'post',
        })
    
    liquidar.form = liquidarForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::negras
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:127
 * @route '/operaciones/vacaciones/{vacacion}/negras'
 */
export const negras = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: negras.url(args, options),
    method: 'post',
})

negras.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/negras',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::negras
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:127
 * @route '/operaciones/vacaciones/{vacacion}/negras'
 */
negras.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return negras.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::negras
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:127
 * @route '/operaciones/vacaciones/{vacacion}/negras'
 */
negras.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: negras.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::negras
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:127
 * @route '/operaciones/vacaciones/{vacacion}/negras'
 */
    const negrasForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: negras.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::negras
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:127
 * @route '/operaciones/vacaciones/{vacacion}/negras'
 */
        negrasForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: negras.url(args, options),
            method: 'post',
        })
    
    negras.form = negrasForm
const VacacionesController = { index, mias, store, show, update, destroy, subirFormato, descargarFormato, aprobar, observar, anular, liquidar, negras }

export default VacacionesController