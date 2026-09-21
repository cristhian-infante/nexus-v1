import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
export const buscarUsuarios = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buscarUsuarios.url(options),
    method: 'get',
})

buscarUsuarios.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios/buscar-usuarios',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
buscarUsuarios.url = (options?: RouteQueryOptions) => {
    return buscarUsuarios.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
buscarUsuarios.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buscarUsuarios.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
buscarUsuarios.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: buscarUsuarios.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
    const buscarUsuariosForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: buscarUsuarios.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
        buscarUsuariosForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buscarUsuarios.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::buscarUsuarios
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:132
 * @route '/inventario/firmas-usuarios/buscar-usuarios'
 */
        buscarUsuariosForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buscarUsuarios.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    buscarUsuarios.form = buscarUsuariosForm
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::trashed
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:46
 * @route '/inventario/firmas-usuarios/papelera'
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::cambiarEstado
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:90
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado'
 */
export const cambiarEstado = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::cambiarEstado
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:90
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado'
 */
cambiarEstado.url = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { firmaUsuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { firmaUsuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    firmaUsuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        firmaUsuario: typeof args.firmaUsuario === 'object'
                ? args.firmaUsuario.id
                : args.firmaUsuario,
                }

    return cambiarEstado.definition.url
            .replace('{firmaUsuario}', parsedArgs.firmaUsuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::cambiarEstado
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:90
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado'
 */
cambiarEstado.patch = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::cambiarEstado
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:90
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::cambiarEstado
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:90
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::restaurar
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:118
 * @route '/inventario/firmas-usuarios/{id}/restaurar'
 */
export const restaurar = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/firmas-usuarios/{id}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::restaurar
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:118
 * @route '/inventario/firmas-usuarios/{id}/restaurar'
 */
restaurar.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return restaurar.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::restaurar
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:118
 * @route '/inventario/firmas-usuarios/{id}/restaurar'
 */
restaurar.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::restaurar
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:118
 * @route '/inventario/firmas-usuarios/{id}/restaurar'
 */
    const restaurarForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::restaurar
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:118
 * @route '/inventario/firmas-usuarios/{id}/restaurar'
 */
        restaurarForm.patch = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::index
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:38
 * @route '/inventario/firmas-usuarios'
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::create
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/create'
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::store
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:58
 * @route '/inventario/firmas-usuarios'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/firmas-usuarios',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::store
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:58
 * @route '/inventario/firmas-usuarios'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::store
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:58
 * @route '/inventario/firmas-usuarios'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::store
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:58
 * @route '/inventario/firmas-usuarios'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::store
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:58
 * @route '/inventario/firmas-usuarios'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
export const show = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios/{firmaUsuario}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
show.url = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { firmaUsuario: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    firmaUsuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        firmaUsuario: args.firmaUsuario,
                }

    return show.definition.url
            .replace('{firmaUsuario}', parsedArgs.firmaUsuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
show.get = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
show.head = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
    const showForm = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
        showForm.get = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::show
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
        showForm.head = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
export const edit = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/firmas-usuarios/{firmaUsuario}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
edit.url = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { firmaUsuario: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    firmaUsuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        firmaUsuario: args.firmaUsuario,
                }

    return edit.definition.url
            .replace('{firmaUsuario}', parsedArgs.firmaUsuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
edit.get = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
edit.head = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
    const editForm = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
        editForm.get = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::edit
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:0
 * @route '/inventario/firmas-usuarios/{firmaUsuario}/edit'
 */
        editForm.head = (args: { firmaUsuario: string | number } | [firmaUsuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
export const update = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/firmas-usuarios/{firmaUsuario}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
update.url = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { firmaUsuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { firmaUsuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    firmaUsuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        firmaUsuario: typeof args.firmaUsuario === 'object'
                ? args.firmaUsuario.id
                : args.firmaUsuario,
                }

    return update.definition.url
            .replace('{firmaUsuario}', parsedArgs.firmaUsuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
update.put = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
update.patch = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
    const updateForm = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
        updateForm.put = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::update
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:72
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
        updateForm.patch = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::destroy
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:106
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
export const destroy = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/firmas-usuarios/{firmaUsuario}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::destroy
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:106
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
destroy.url = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { firmaUsuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { firmaUsuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    firmaUsuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        firmaUsuario: typeof args.firmaUsuario === 'object'
                ? args.firmaUsuario.id
                : args.firmaUsuario,
                }

    return destroy.definition.url
            .replace('{firmaUsuario}', parsedArgs.firmaUsuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::destroy
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:106
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
destroy.delete = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::destroy
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:106
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
    const destroyForm = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FirmaUsuarioController::destroy
 * @see app/Http/Controllers/Inventario/FirmaUsuarioController.php:106
 * @route '/inventario/firmas-usuarios/{firmaUsuario}'
 */
        destroyForm.delete = (args: { firmaUsuario: number | { id: number } } | [firmaUsuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const firmasUsuarios = {
    buscarUsuarios: Object.assign(buscarUsuarios, buscarUsuarios),
trashed: Object.assign(trashed, trashed),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
restaurar: Object.assign(restaurar, restaurar),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default firmasUsuarios