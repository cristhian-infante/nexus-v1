import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/software/licencias',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::index
 * @see app/Http/Controllers/Software/LicenciaController.php:47
 * @route '/software/licencias'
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
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/software/licencias/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::trashed
 * @see app/Http/Controllers/Software/LicenciaController.php:52
 * @route '/software/licencias/papelera'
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
* @see \App\Http\Controllers\Software\LicenciaController::store
 * @see app/Http/Controllers/Software/LicenciaController.php:90
 * @route '/software/licencias'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/software/licencias',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::store
 * @see app/Http/Controllers/Software/LicenciaController.php:90
 * @route '/software/licencias'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::store
 * @see app/Http/Controllers/Software/LicenciaController.php:90
 * @route '/software/licencias'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::store
 * @see app/Http/Controllers/Software/LicenciaController.php:90
 * @route '/software/licencias'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::store
 * @see app/Http/Controllers/Software/LicenciaController.php:90
 * @route '/software/licencias'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::update
 * @see app/Http/Controllers/Software/LicenciaController.php:97
 * @route '/software/licencias/{licencia}'
 */
export const update = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/software/licencias/{licencia}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::update
 * @see app/Http/Controllers/Software/LicenciaController.php:97
 * @route '/software/licencias/{licencia}'
 */
update.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return update.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::update
 * @see app/Http/Controllers/Software/LicenciaController.php:97
 * @route '/software/licencias/{licencia}'
 */
update.put = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::update
 * @see app/Http/Controllers/Software/LicenciaController.php:97
 * @route '/software/licencias/{licencia}'
 */
    const updateForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::update
 * @see app/Http/Controllers/Software/LicenciaController.php:97
 * @route '/software/licencias/{licencia}'
 */
        updateForm.put = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::destroy
 * @see app/Http/Controllers/Software/LicenciaController.php:111
 * @route '/software/licencias/{licencia}'
 */
export const destroy = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/software/licencias/{licencia}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::destroy
 * @see app/Http/Controllers/Software/LicenciaController.php:111
 * @route '/software/licencias/{licencia}'
 */
destroy.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return destroy.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::destroy
 * @see app/Http/Controllers/Software/LicenciaController.php:111
 * @route '/software/licencias/{licencia}'
 */
destroy.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::destroy
 * @see app/Http/Controllers/Software/LicenciaController.php:111
 * @route '/software/licencias/{licencia}'
 */
    const destroyForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::destroy
 * @see app/Http/Controllers/Software/LicenciaController.php:111
 * @route '/software/licencias/{licencia}'
 */
        destroyForm.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::toggleStatus
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
export const toggleStatus = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

toggleStatus.definition = {
    methods: ["patch"],
    url: '/software/licencias/{licencia}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::toggleStatus
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
toggleStatus.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return toggleStatus.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::toggleStatus
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
toggleStatus.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::toggleStatus
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
    const toggleStatusForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::toggleStatus
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
        toggleStatusForm.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
export const revelarClave = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: revelarClave.url(args, options),
    method: 'get',
})

revelarClave.definition = {
    methods: ["get","head"],
    url: '/software/licencias/{licencia}/clave',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
revelarClave.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return revelarClave.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
revelarClave.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: revelarClave.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
revelarClave.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: revelarClave.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
    const revelarClaveForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: revelarClave.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
        revelarClaveForm.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: revelarClave.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::revelarClave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
        revelarClaveForm.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: revelarClave.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    revelarClave.form = revelarClaveForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
export const equipos = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: equipos.url(args, options),
    method: 'get',
})

equipos.definition = {
    methods: ["get","head"],
    url: '/software/licencias/{licencia}/equipos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
equipos.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return equipos.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
equipos.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: equipos.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
equipos.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: equipos.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
    const equiposForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: equipos.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
        equiposForm.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: equipos.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::equipos
 * @see app/Http/Controllers/Software/LicenciaController.php:72
 * @route '/software/licencias/{licencia}/equipos'
 */
        equiposForm.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: equipos.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    equipos.form = equiposForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
export const candidatos = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: candidatos.url(args, options),
    method: 'get',
})

candidatos.definition = {
    methods: ["get","head"],
    url: '/software/licencias/{licencia}/equipos/candidatos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return candidatos.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: candidatos.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: candidatos.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
    const candidatosForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: candidatos.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
        candidatosForm.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: candidatos.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
        candidatosForm.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: candidatos.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    candidatos.form = candidatosForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::asignarEquipos
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
export const asignarEquipos = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignarEquipos.url(args, options),
    method: 'post',
})

asignarEquipos.definition = {
    methods: ["post"],
    url: '/software/licencias/{licencia}/equipos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::asignarEquipos
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
asignarEquipos.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return asignarEquipos.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::asignarEquipos
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
asignarEquipos.post = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignarEquipos.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::asignarEquipos
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
    const asignarEquiposForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: asignarEquipos.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::asignarEquipos
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
        asignarEquiposForm.post = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: asignarEquipos.url(args, options),
            method: 'post',
        })
    
    asignarEquipos.form = asignarEquiposForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::liberarEquipo
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
export const liberarEquipo = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: liberarEquipo.url(args, options),
    method: 'delete',
})

liberarEquipo.definition = {
    methods: ["delete"],
    url: '/software/licencias/{licencia}/equipos/{equipo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::liberarEquipo
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
liberarEquipo.url = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                    equipo: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                                equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return liberarEquipo.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::liberarEquipo
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
liberarEquipo.delete = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: liberarEquipo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::liberarEquipo
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
    const liberarEquipoForm = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: liberarEquipo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::liberarEquipo
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
        liberarEquipoForm.delete = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: liberarEquipo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    liberarEquipo.form = liberarEquipoForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::restore
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
export const restore = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

restore.definition = {
    methods: ["patch"],
    url: '/software/licencias/{licencia}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::restore
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
restore.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return restore.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::restore
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
restore.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::restore
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
    const restoreForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::restore
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
        restoreForm.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::forceDelete
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
export const forceDelete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

forceDelete.definition = {
    methods: ["delete"],
    url: '/software/licencias/{licencia}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::forceDelete
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
forceDelete.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return forceDelete.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::forceDelete
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
forceDelete.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::forceDelete
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
    const forceDeleteForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::forceDelete
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
        forceDeleteForm.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    forceDelete.form = forceDeleteForm
const LicenciaController = { index, trashed, store, update, destroy, toggleStatus, revelarClave, equipos, candidatos, asignarEquipos, liberarEquipo, restore, forceDelete }

export default LicenciaController