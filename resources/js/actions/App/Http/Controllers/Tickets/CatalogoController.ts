import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/catalogos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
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
* @see \App\Http\Controllers\Tickets\CatalogoController::storeCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:54
 * @route '/soporte/catalogos/categorias'
 */
export const storeCategoria = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategoria.url(options),
    method: 'post',
})

storeCategoria.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/categorias',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:54
 * @route '/soporte/catalogos/categorias'
 */
storeCategoria.url = (options?: RouteQueryOptions) => {
    return storeCategoria.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:54
 * @route '/soporte/catalogos/categorias'
 */
storeCategoria.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCategoria.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:54
 * @route '/soporte/catalogos/categorias'
 */
    const storeCategoriaForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCategoria.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:54
 * @route '/soporte/catalogos/categorias'
 */
        storeCategoriaForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCategoria.url(options),
            method: 'post',
        })
    
    storeCategoria.form = storeCategoriaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:61
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
export const updateCategoria = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategoria.url(args, options),
    method: 'put',
})

updateCategoria.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/categorias/{categoria}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:61
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
updateCategoria.url = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { categoria: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { categoria: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    categoria: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        categoria: typeof args.categoria === 'object'
                ? args.categoria.id
                : args.categoria,
                }

    return updateCategoria.definition.url
            .replace('{categoria}', parsedArgs.categoria.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:61
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
updateCategoria.put = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateCategoria.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:61
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
    const updateCategoriaForm = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateCategoria.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:61
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
        updateCategoriaForm.put = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateCategoria.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateCategoria.form = updateCategoriaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:68
 * @route '/soporte/catalogos/categorias/{categoria}/cambiar-estado'
 */
export const toggleCategoria = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleCategoria.url(args, options),
    method: 'patch',
})

toggleCategoria.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/categorias/{categoria}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:68
 * @route '/soporte/catalogos/categorias/{categoria}/cambiar-estado'
 */
toggleCategoria.url = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { categoria: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { categoria: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    categoria: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        categoria: typeof args.categoria === 'object'
                ? args.categoria.id
                : args.categoria,
                }

    return toggleCategoria.definition.url
            .replace('{categoria}', parsedArgs.categoria.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:68
 * @route '/soporte/catalogos/categorias/{categoria}/cambiar-estado'
 */
toggleCategoria.patch = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleCategoria.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:68
 * @route '/soporte/catalogos/categorias/{categoria}/cambiar-estado'
 */
    const toggleCategoriaForm = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleCategoria.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:68
 * @route '/soporte/catalogos/categorias/{categoria}/cambiar-estado'
 */
        toggleCategoriaForm.patch = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleCategoria.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleCategoria.form = toggleCategoriaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:73
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
export const destroyCategoria = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategoria.url(args, options),
    method: 'delete',
})

destroyCategoria.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/categorias/{categoria}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:73
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
destroyCategoria.url = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { categoria: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { categoria: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    categoria: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        categoria: typeof args.categoria === 'object'
                ? args.categoria.id
                : args.categoria,
                }

    return destroyCategoria.definition.url
            .replace('{categoria}', parsedArgs.categoria.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:73
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
destroyCategoria.delete = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyCategoria.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:73
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
    const destroyCategoriaForm = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyCategoria.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyCategoria
 * @see app/Http/Controllers/Tickets/CatalogoController.php:73
 * @route '/soporte/catalogos/categorias/{categoria}'
 */
        destroyCategoriaForm.delete = (args: { categoria: number | { id: number } } | [categoria: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyCategoria.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyCategoria.form = destroyCategoriaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
export const storeModulo = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeModulo.url(options),
    method: 'post',
})

storeModulo.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/modulos-siga',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
storeModulo.url = (options?: RouteQueryOptions) => {
    return storeModulo.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
storeModulo.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeModulo.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
    const storeModuloForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeModulo.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:84
 * @route '/soporte/catalogos/modulos-siga'
 */
        storeModuloForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeModulo.url(options),
            method: 'post',
        })
    
    storeModulo.form = storeModuloForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
export const updateModulo = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateModulo.url(args, options),
    method: 'put',
})

updateModulo.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/modulos-siga/{modulo}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
updateModulo.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return updateModulo.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
updateModulo.put = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateModulo.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
    const updateModuloForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateModulo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:91
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
        updateModuloForm.put = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateModulo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateModulo.form = updateModuloForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
export const toggleModulo = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleModulo.url(args, options),
    method: 'patch',
})

toggleModulo.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
toggleModulo.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return toggleModulo.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
toggleModulo.patch = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleModulo.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
    const toggleModuloForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleModulo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:98
 * @route '/soporte/catalogos/modulos-siga/{modulo}/cambiar-estado'
 */
        toggleModuloForm.patch = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleModulo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleModulo.form = toggleModuloForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
export const destroyModulo = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyModulo.url(args, options),
    method: 'delete',
})

destroyModulo.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/modulos-siga/{modulo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
destroyModulo.url = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modulo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { modulo: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    modulo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modulo: typeof args.modulo === 'object'
                ? args.modulo.id
                : args.modulo,
                }

    return destroyModulo.definition.url
            .replace('{modulo}', parsedArgs.modulo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
destroyModulo.delete = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyModulo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
    const destroyModuloForm = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyModulo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyModulo
 * @see app/Http/Controllers/Tickets/CatalogoController.php:103
 * @route '/soporte/catalogos/modulos-siga/{modulo}'
 */
        destroyModuloForm.delete = (args: { modulo: number | { id: number } } | [modulo: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyModulo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyModulo.form = destroyModuloForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
export const storeAplicacion = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAplicacion.url(options),
    method: 'post',
})

storeAplicacion.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/aplicaciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
storeAplicacion.url = (options?: RouteQueryOptions) => {
    return storeAplicacion.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
storeAplicacion.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeAplicacion.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
    const storeAplicacionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeAplicacion.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:114
 * @route '/soporte/catalogos/aplicaciones'
 */
        storeAplicacionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeAplicacion.url(options),
            method: 'post',
        })
    
    storeAplicacion.form = storeAplicacionForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
export const updateAplicacion = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAplicacion.url(args, options),
    method: 'put',
})

updateAplicacion.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
updateAplicacion.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return updateAplicacion.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
updateAplicacion.put = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateAplicacion.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
    const updateAplicacionForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateAplicacion.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:121
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
        updateAplicacionForm.put = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateAplicacion.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateAplicacion.form = updateAplicacionForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
export const toggleAplicacion = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleAplicacion.url(args, options),
    method: 'patch',
})

toggleAplicacion.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
toggleAplicacion.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return toggleAplicacion.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
toggleAplicacion.patch = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleAplicacion.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
    const toggleAplicacionForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleAplicacion.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::toggleAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:128
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}/cambiar-estado'
 */
        toggleAplicacionForm.patch = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleAplicacion.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleAplicacion.form = toggleAplicacionForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
export const destroyAplicacion = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAplicacion.url(args, options),
    method: 'delete',
})

destroyAplicacion.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/aplicaciones/{aplicacion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
destroyAplicacion.url = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { aplicacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { aplicacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    aplicacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        aplicacion: typeof args.aplicacion === 'object'
                ? args.aplicacion.id
                : args.aplicacion,
                }

    return destroyAplicacion.definition.url
            .replace('{aplicacion}', parsedArgs.aplicacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
destroyAplicacion.delete = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyAplicacion.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
    const destroyAplicacionForm = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyAplicacion.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyAplicacion
 * @see app/Http/Controllers/Tickets/CatalogoController.php:133
 * @route '/soporte/catalogos/aplicaciones/{aplicacion}'
 */
        destroyAplicacionForm.delete = (args: { aplicacion: number | { id: number } } | [aplicacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyAplicacion.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyAplicacion.form = destroyAplicacionForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
export const storeZona = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeZona.url(options),
    method: 'post',
})

storeZona.definition = {
    methods: ["post"],
    url: '/soporte/catalogos/zonas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
storeZona.url = (options?: RouteQueryOptions) => {
    return storeZona.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
storeZona.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeZona.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
    const storeZonaForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeZona.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::storeZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:144
 * @route '/soporte/catalogos/zonas'
 */
        storeZonaForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeZona.url(options),
            method: 'post',
        })
    
    storeZona.form = storeZonaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
export const updateZona = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateZona.url(args, options),
    method: 'put',
})

updateZona.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/zonas/{zona}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
updateZona.url = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zona: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zona: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zona: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zona: typeof args.zona === 'object'
                ? args.zona.id
                : args.zona,
                }

    return updateZona.definition.url
            .replace('{zona}', parsedArgs.zona.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
updateZona.put = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateZona.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
    const updateZonaForm = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateZona.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:151
 * @route '/soporte/catalogos/zonas/{zona}'
 */
        updateZonaForm.put = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateZona.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateZona.form = updateZonaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
export const destroyZona = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyZona.url(args, options),
    method: 'delete',
})

destroyZona.definition = {
    methods: ["delete"],
    url: '/soporte/catalogos/zonas/{zona}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
destroyZona.url = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zona: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zona: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zona: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zona: typeof args.zona === 'object'
                ? args.zona.id
                : args.zona,
                }

    return destroyZona.definition.url
            .replace('{zona}', parsedArgs.zona.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
destroyZona.delete = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyZona.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
    const destroyZonaForm = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyZona.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::destroyZona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:159
 * @route '/soporte/catalogos/zonas/{zona}'
 */
        destroyZonaForm.delete = (args: { zona: number | { id: number } } | [zona: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyZona.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyZona.form = destroyZonaForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zonaSede
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
export const zonaSede = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: zonaSede.url(args, options),
    method: 'patch',
})

zonaSede.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/sedes/{sede}/zona',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zonaSede
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
zonaSede.url = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sede: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sede: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sede: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sede: typeof args.sede === 'object'
                ? args.sede.id
                : args.sede,
                }

    return zonaSede.definition.url
            .replace('{sede}', parsedArgs.sede.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zonaSede
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
zonaSede.patch = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: zonaSede.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::zonaSede
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
    const zonaSedeForm = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: zonaSede.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::zonaSede
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
        zonaSedeForm.patch = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: zonaSede.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    zonaSede.form = zonaSedeForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::coberturaTecnico
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
export const coberturaTecnico = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: coberturaTecnico.url(args, options),
    method: 'put',
})

coberturaTecnico.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/tecnicos/{tecnico}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::coberturaTecnico
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
coberturaTecnico.url = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tecnico: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { tecnico: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tecnico: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tecnico: typeof args.tecnico === 'object'
                ? args.tecnico.id
                : args.tecnico,
                }

    return coberturaTecnico.definition.url
            .replace('{tecnico}', parsedArgs.tecnico.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::coberturaTecnico
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
coberturaTecnico.put = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: coberturaTecnico.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::coberturaTecnico
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
    const coberturaTecnicoForm = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: coberturaTecnico.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::coberturaTecnico
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
        coberturaTecnicoForm.put = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: coberturaTecnico.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    coberturaTecnico.form = coberturaTecnicoForm
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateSlas
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
export const updateSlas = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateSlas.url(options),
    method: 'put',
})

updateSlas.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/tiempos',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateSlas
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
updateSlas.url = (options?: RouteQueryOptions) => {
    return updateSlas.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateSlas
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
updateSlas.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: updateSlas.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateSlas
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
    const updateSlasForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateSlas.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::updateSlas
 * @see app/Http/Controllers/Tickets/CatalogoController.php:185
 * @route '/soporte/catalogos/tiempos'
 */
        updateSlasForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateSlas.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    updateSlas.form = updateSlasForm
const CatalogoController = { index, storeCategoria, updateCategoria, toggleCategoria, destroyCategoria, storeModulo, updateModulo, toggleModulo, destroyModulo, storeAplicacion, updateAplicacion, toggleAplicacion, destroyAplicacion, storeZona, updateZona, destroyZona, zonaSede, coberturaTecnico, updateSlas }

export default CatalogoController