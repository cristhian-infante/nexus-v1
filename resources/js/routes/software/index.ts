import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
export const index = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/software/{tipo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
index.url = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                }

    return index.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
index.get = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
index.head = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
    const indexForm = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
        indexForm.get = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\SoftwareController::index
 * @see app/Http/Controllers/Software/SoftwareController.php:32
 * @route '/software/{tipo}'
 */
        indexForm.head = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
export const trashed = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(args, options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/software/{tipo}/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
trashed.url = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                }

    return trashed.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
trashed.get = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
trashed.head = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
    const trashedForm = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
        trashedForm.get = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\SoftwareController::trashed
 * @see app/Http/Controllers/Software/SoftwareController.php:42
 * @route '/software/{tipo}/papelera'
 */
        trashedForm.head = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    trashed.form = trashedForm
/**
* @see \App\Http\Controllers\Software\SoftwareController::store
 * @see app/Http/Controllers/Software/SoftwareController.php:56
 * @route '/software/{tipo}'
 */
export const store = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/software/{tipo}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::store
 * @see app/Http/Controllers/Software/SoftwareController.php:56
 * @route '/software/{tipo}'
 */
store.url = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                }

    return store.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::store
 * @see app/Http/Controllers/Software/SoftwareController.php:56
 * @route '/software/{tipo}'
 */
store.post = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::store
 * @see app/Http/Controllers/Software/SoftwareController.php:56
 * @route '/software/{tipo}'
 */
    const storeForm = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::store
 * @see app/Http/Controllers/Software/SoftwareController.php:56
 * @route '/software/{tipo}'
 */
        storeForm.post = (args: { tipo: string | number } | [tipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Software\SoftwareController::update
 * @see app/Http/Controllers/Software/SoftwareController.php:65
 * @route '/software/{tipo}/{software}'
 */
export const update = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/software/{tipo}/{software}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::update
 * @see app/Http/Controllers/Software/SoftwareController.php:65
 * @route '/software/{tipo}/{software}'
 */
update.url = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                    software: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                                software: typeof args.software === 'object'
                ? args.software.id
                : args.software,
                }

    return update.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace('{software}', parsedArgs.software.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::update
 * @see app/Http/Controllers/Software/SoftwareController.php:65
 * @route '/software/{tipo}/{software}'
 */
update.put = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::update
 * @see app/Http/Controllers/Software/SoftwareController.php:65
 * @route '/software/{tipo}/{software}'
 */
    const updateForm = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::update
 * @see app/Http/Controllers/Software/SoftwareController.php:65
 * @route '/software/{tipo}/{software}'
 */
        updateForm.put = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\SoftwareController::destroy
 * @see app/Http/Controllers/Software/SoftwareController.php:85
 * @route '/software/{tipo}/{software}'
 */
export const destroy = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/software/{tipo}/{software}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::destroy
 * @see app/Http/Controllers/Software/SoftwareController.php:85
 * @route '/software/{tipo}/{software}'
 */
destroy.url = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                    software: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                                software: typeof args.software === 'object'
                ? args.software.id
                : args.software,
                }

    return destroy.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace('{software}', parsedArgs.software.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::destroy
 * @see app/Http/Controllers/Software/SoftwareController.php:85
 * @route '/software/{tipo}/{software}'
 */
destroy.delete = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::destroy
 * @see app/Http/Controllers/Software/SoftwareController.php:85
 * @route '/software/{tipo}/{software}'
 */
    const destroyForm = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::destroy
 * @see app/Http/Controllers/Software/SoftwareController.php:85
 * @route '/software/{tipo}/{software}'
 */
        destroyForm.delete = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\SoftwareController::cambiarEstado
 * @see app/Http/Controllers/Software/SoftwareController.php:74
 * @route '/software/{tipo}/{software}/cambiar-estado'
 */
export const cambiarEstado = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/software/{tipo}/{software}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::cambiarEstado
 * @see app/Http/Controllers/Software/SoftwareController.php:74
 * @route '/software/{tipo}/{software}/cambiar-estado'
 */
cambiarEstado.url = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                    software: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                                software: typeof args.software === 'object'
                ? args.software.id
                : args.software,
                }

    return cambiarEstado.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace('{software}', parsedArgs.software.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::cambiarEstado
 * @see app/Http/Controllers/Software/SoftwareController.php:74
 * @route '/software/{tipo}/{software}/cambiar-estado'
 */
cambiarEstado.patch = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::cambiarEstado
 * @see app/Http/Controllers/Software/SoftwareController.php:74
 * @route '/software/{tipo}/{software}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::cambiarEstado
 * @see app/Http/Controllers/Software/SoftwareController.php:74
 * @route '/software/{tipo}/{software}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\SoftwareController::restaurar
 * @see app/Http/Controllers/Software/SoftwareController.php:94
 * @route '/software/{tipo}/{software}/restaurar'
 */
export const restaurar = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/software/{tipo}/{software}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::restaurar
 * @see app/Http/Controllers/Software/SoftwareController.php:94
 * @route '/software/{tipo}/{software}/restaurar'
 */
restaurar.url = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                    software: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                                software: typeof args.software === 'object'
                ? args.software.id
                : args.software,
                }

    return restaurar.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace('{software}', parsedArgs.software.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::restaurar
 * @see app/Http/Controllers/Software/SoftwareController.php:94
 * @route '/software/{tipo}/{software}/restaurar'
 */
restaurar.patch = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::restaurar
 * @see app/Http/Controllers/Software/SoftwareController.php:94
 * @route '/software/{tipo}/{software}/restaurar'
 */
    const restaurarForm = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::restaurar
 * @see app/Http/Controllers/Software/SoftwareController.php:94
 * @route '/software/{tipo}/{software}/restaurar'
 */
        restaurarForm.patch = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Software\SoftwareController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/SoftwareController.php:103
 * @route '/software/{tipo}/{software}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/software/{tipo}/{software}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\SoftwareController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/SoftwareController.php:103
 * @route '/software/{tipo}/{software}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    tipo: args[0],
                    software: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo: args.tipo,
                                software: typeof args.software === 'object'
                ? args.software.id
                : args.software,
                }

    return eliminarDefinitivo.definition.url
            .replace('{tipo}', parsedArgs.tipo.toString())
            .replace('{software}', parsedArgs.software.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\SoftwareController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/SoftwareController.php:103
 * @route '/software/{tipo}/{software}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\SoftwareController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/SoftwareController.php:103
 * @route '/software/{tipo}/{software}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\SoftwareController::eliminarDefinitivo
 * @see app/Http/Controllers/Software/SoftwareController.php:103
 * @route '/software/{tipo}/{software}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { tipo: string | number, software: number | { id: number } } | [tipo: string | number, software: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const software = {
    index: Object.assign(index, index),
trashed: Object.assign(trashed, trashed),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
restaurar: Object.assign(restaurar, restaurar),
eliminarDefinitivo: Object.assign(eliminarDefinitivo, eliminarDefinitivo),
}

export default software