import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import equipos8ec490 from './equipos'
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
* @see \App\Http\Controllers\Software\LicenciaController::cambiarEstado
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
export const cambiarEstado = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/software/licencias/{licencia}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::cambiarEstado
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
cambiarEstado.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return cambiarEstado.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::cambiarEstado
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
cambiarEstado.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::cambiarEstado
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::cambiarEstado
 * @see app/Http/Controllers/Software/LicenciaController.php:104
 * @route '/software/licencias/{licencia}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
export const clave = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clave.url(args, options),
    method: 'get',
})

clave.definition = {
    methods: ["get","head"],
    url: '/software/licencias/{licencia}/clave',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
clave.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return clave.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
clave.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: clave.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
clave.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: clave.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
    const claveForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: clave.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
        claveForm.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: clave.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::clave
 * @see app/Http/Controllers/Software/LicenciaController.php:60
 * @route '/software/licencias/{licencia}/clave'
 */
        claveForm.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: clave.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    clave.form = claveForm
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
* @see \App\Http\Controllers\Software\LicenciaController::restaurar
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
export const restaurar = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/software/licencias/{licencia}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::restaurar
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
restaurar.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return restaurar.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::restaurar
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
restaurar.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::restaurar
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
    const restaurarForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::restaurar
 * @see app/Http/Controllers/Software/LicenciaController.php:118
 * @route '/software/licencias/{licencia}/restaurar'
 */
        restaurarForm.patch = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\LicenciaController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/software/licencias/{licencia}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return eliminarDefinitivo.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/LicenciaController.php:125
 * @route '/software/licencias/{licencia}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const licencias = {
    index: Object.assign(index, index),
trashed: Object.assign(trashed, trashed),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
clave: Object.assign(clave, clave),
equipos: Object.assign(equipos, equipos8ec490),
restaurar: Object.assign(restaurar, restaurar),
eliminarDefinitivo: Object.assign(eliminarDefinitivo, eliminarDefinitivo),
}

export default licencias