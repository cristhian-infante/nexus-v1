import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::trashed
 * @see app/Http/Controllers/Inventario/EquipoController.php:206
 * @route '/inventario/equipos/papelera'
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
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
export const ultimaEtiqueta = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ultimaEtiqueta.url(options),
    method: 'get',
})

ultimaEtiqueta.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/ultima-etiqueta',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
ultimaEtiqueta.url = (options?: RouteQueryOptions) => {
    return ultimaEtiqueta.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
ultimaEtiqueta.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ultimaEtiqueta.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
ultimaEtiqueta.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ultimaEtiqueta.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
    const ultimaEtiquetaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ultimaEtiqueta.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
        ultimaEtiquetaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ultimaEtiqueta.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::ultimaEtiqueta
 * @see app/Http/Controllers/Inventario/EquipoController.php:274
 * @route '/inventario/equipos/ultima-etiqueta'
 */
        ultimaEtiquetaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ultimaEtiqueta.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    ultimaEtiqueta.form = ultimaEtiquetaForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
export const etiquetas = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: etiquetas.url(options),
    method: 'get',
})

etiquetas.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/etiquetas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
etiquetas.url = (options?: RouteQueryOptions) => {
    return etiquetas.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
etiquetas.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: etiquetas.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
etiquetas.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: etiquetas.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
    const etiquetasForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: etiquetas.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
        etiquetasForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: etiquetas.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::etiquetas
 * @see app/Http/Controllers/Inventario/EquipoController.php:78
 * @route '/inventario/equipos/etiquetas'
 */
        etiquetasForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: etiquetas.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    etiquetas.form = etiquetasForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
export const exportar = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportar.url(options),
    method: 'get',
})

exportar.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/exportar',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
exportar.url = (options?: RouteQueryOptions) => {
    return exportar.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
exportar.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportar.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
exportar.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportar.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
    const exportarForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportar.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
        exportarForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportar.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::exportar
 * @see app/Http/Controllers/Inventario/EquipoController.php:70
 * @route '/inventario/equipos/exportar'
 */
        exportarForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportar.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportar.form = exportarForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::toggleStatus
 * @see app/Http/Controllers/Inventario/EquipoController.php:256
 * @route '/inventario/equipos/{equipo}/cambiar-estado'
 */
export const toggleStatus = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

toggleStatus.definition = {
    methods: ["patch"],
    url: '/inventario/equipos/{equipo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::toggleStatus
 * @see app/Http/Controllers/Inventario/EquipoController.php:256
 * @route '/inventario/equipos/{equipo}/cambiar-estado'
 */
toggleStatus.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return toggleStatus.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::toggleStatus
 * @see app/Http/Controllers/Inventario/EquipoController.php:256
 * @route '/inventario/equipos/{equipo}/cambiar-estado'
 */
toggleStatus.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::toggleStatus
 * @see app/Http/Controllers/Inventario/EquipoController.php:256
 * @route '/inventario/equipos/{equipo}/cambiar-estado'
 */
    const toggleStatusForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::toggleStatus
 * @see app/Http/Controllers/Inventario/EquipoController.php:256
 * @route '/inventario/equipos/{equipo}/cambiar-estado'
 */
        toggleStatusForm.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\EquipoController::restore
 * @see app/Http/Controllers/Inventario/EquipoController.php:232
 * @route '/inventario/equipos/{equipo}/restaurar'
 */
export const restore = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

restore.definition = {
    methods: ["patch"],
    url: '/inventario/equipos/{equipo}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::restore
 * @see app/Http/Controllers/Inventario/EquipoController.php:232
 * @route '/inventario/equipos/{equipo}/restaurar'
 */
restore.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return restore.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::restore
 * @see app/Http/Controllers/Inventario/EquipoController.php:232
 * @route '/inventario/equipos/{equipo}/restaurar'
 */
restore.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::restore
 * @see app/Http/Controllers/Inventario/EquipoController.php:232
 * @route '/inventario/equipos/{equipo}/restaurar'
 */
    const restoreForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::restore
 * @see app/Http/Controllers/Inventario/EquipoController.php:232
 * @route '/inventario/equipos/{equipo}/restaurar'
 */
        restoreForm.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\EquipoController::forceDelete
 * @see app/Http/Controllers/Inventario/EquipoController.php:244
 * @route '/inventario/equipos/{equipo}/eliminar-definitivo'
 */
export const forceDelete = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

forceDelete.definition = {
    methods: ["delete"],
    url: '/inventario/equipos/{equipo}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::forceDelete
 * @see app/Http/Controllers/Inventario/EquipoController.php:244
 * @route '/inventario/equipos/{equipo}/eliminar-definitivo'
 */
forceDelete.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return forceDelete.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::forceDelete
 * @see app/Http/Controllers/Inventario/EquipoController.php:244
 * @route '/inventario/equipos/{equipo}/eliminar-definitivo'
 */
forceDelete.delete = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::forceDelete
 * @see app/Http/Controllers/Inventario/EquipoController.php:244
 * @route '/inventario/equipos/{equipo}/eliminar-definitivo'
 */
    const forceDeleteForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::forceDelete
 * @see app/Http/Controllers/Inventario/EquipoController.php:244
 * @route '/inventario/equipos/{equipo}/eliminar-definitivo'
 */
        forceDeleteForm.delete = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    forceDelete.form = forceDeleteForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::StoreChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:284
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
export const StoreChecklistSeguridad = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: StoreChecklistSeguridad.url(args, options),
    method: 'post',
})

StoreChecklistSeguridad.definition = {
    methods: ["post"],
    url: '/inventario/equipos/{equipo}/configuraciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::StoreChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:284
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
StoreChecklistSeguridad.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return StoreChecklistSeguridad.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::StoreChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:284
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
StoreChecklistSeguridad.post = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: StoreChecklistSeguridad.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::StoreChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:284
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
    const StoreChecklistSeguridadForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: StoreChecklistSeguridad.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::StoreChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:284
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
        StoreChecklistSeguridadForm.post = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: StoreChecklistSeguridad.url(args, options),
            method: 'post',
        })
    
    StoreChecklistSeguridad.form = StoreChecklistSeguridadForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::updateChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:298
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
export const updateChecklistSeguridad = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateChecklistSeguridad.url(args, options),
    method: 'put',
})

updateChecklistSeguridad.definition = {
    methods: ["put"],
    url: '/inventario/equipos/{equipo}/configuraciones',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::updateChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:298
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
updateChecklistSeguridad.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return updateChecklistSeguridad.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::updateChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:298
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
updateChecklistSeguridad.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateChecklistSeguridad.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::updateChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:298
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
    const updateChecklistSeguridadForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateChecklistSeguridad.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::updateChecklistSeguridad
 * @see app/Http/Controllers/Inventario/EquipoController.php:298
 * @route '/inventario/equipos/{equipo}/configuraciones'
 */
        updateChecklistSeguridadForm.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateChecklistSeguridad.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateChecklistSeguridad.form = updateChecklistSeguridadForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::index
 * @see app/Http/Controllers/Inventario/EquipoController.php:42
 * @route '/inventario/equipos'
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
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::create
 * @see app/Http/Controllers/Inventario/EquipoController.php:83
 * @route '/inventario/equipos/create'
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
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:88
 * @route '/inventario/equipos'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/equipos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:88
 * @route '/inventario/equipos'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:88
 * @route '/inventario/equipos'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:88
 * @route '/inventario/equipos'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::store
 * @see app/Http/Controllers/Inventario/EquipoController.php:88
 * @route '/inventario/equipos'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
export const show = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/{equipo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
show.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return show.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
show.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
show.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
    const showForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
        showForm.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::show
 * @see app/Http/Controllers/Inventario/EquipoController.php:160
 * @route '/inventario/equipos/{equipo}'
 */
        showForm.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
export const edit = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/{equipo}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
edit.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return edit.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
edit.get = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
edit.head = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
    const editForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
        editForm.get = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::edit
 * @see app/Http/Controllers/Inventario/EquipoController.php:112
 * @route '/inventario/equipos/{equipo}/edit'
 */
        editForm.head = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
export const update = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/equipos/{equipo}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
update.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return update.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
update.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
update.patch = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
    const updateForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
        updateForm.put = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\EquipoController::update
 * @see app/Http/Controllers/Inventario/EquipoController.php:130
 * @route '/inventario/equipos/{equipo}'
 */
        updateForm.patch = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\EquipoController::destroy
 * @see app/Http/Controllers/Inventario/EquipoController.php:192
 * @route '/inventario/equipos/{equipo}'
 */
export const destroy = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/equipos/{equipo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\EquipoController::destroy
 * @see app/Http/Controllers/Inventario/EquipoController.php:192
 * @route '/inventario/equipos/{equipo}'
 */
destroy.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return destroy.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\EquipoController::destroy
 * @see app/Http/Controllers/Inventario/EquipoController.php:192
 * @route '/inventario/equipos/{equipo}'
 */
destroy.delete = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\EquipoController::destroy
 * @see app/Http/Controllers/Inventario/EquipoController.php:192
 * @route '/inventario/equipos/{equipo}'
 */
    const destroyForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\EquipoController::destroy
 * @see app/Http/Controllers/Inventario/EquipoController.php:192
 * @route '/inventario/equipos/{equipo}'
 */
        destroyForm.delete = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const EquipoController = { trashed, ultimaEtiqueta, etiquetas, exportar, toggleStatus, restore, forceDelete, StoreChecklistSeguridad, updateChecklistSeguridad, index, create, store, show, edit, update, destroy }

export default EquipoController