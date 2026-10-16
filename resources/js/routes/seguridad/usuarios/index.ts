import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/seguridad/usuarios/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::trashed
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:93
 * @route '/seguridad/usuarios/papelera'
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
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
export const sincronizarEntra = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sincronizarEntra.url(options),
    method: 'post',
})

sincronizarEntra.definition = {
    methods: ["post"],
    url: '/seguridad/usuarios/sincronizar-entra',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
sincronizarEntra.url = (options?: RouteQueryOptions) => {
    return sincronizarEntra.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
sincronizarEntra.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sincronizarEntra.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
    const sincronizarEntraForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sincronizarEntra.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
        sincronizarEntraForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sincronizarEntra.url(options),
            method: 'post',
        })
    
    sincronizarEntra.form = sincronizarEntraForm
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::cambiarEstado
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:165
 * @route '/seguridad/usuarios/{usuario}/cambiar-estado'
 */
export const cambiarEstado = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/seguridad/usuarios/{usuario}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::cambiarEstado
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:165
 * @route '/seguridad/usuarios/{usuario}/cambiar-estado'
 */
cambiarEstado.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return cambiarEstado.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::cambiarEstado
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:165
 * @route '/seguridad/usuarios/{usuario}/cambiar-estado'
 */
cambiarEstado.patch = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::cambiarEstado
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:165
 * @route '/seguridad/usuarios/{usuario}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::cambiarEstado
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:165
 * @route '/seguridad/usuarios/{usuario}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::restaurar
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:145
 * @route '/seguridad/usuarios/{usuario}/restaurar'
 */
export const restaurar = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/seguridad/usuarios/{usuario}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::restaurar
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:145
 * @route '/seguridad/usuarios/{usuario}/restaurar'
 */
restaurar.url = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: args.usuario,
                }

    return restaurar.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::restaurar
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:145
 * @route '/seguridad/usuarios/{usuario}/restaurar'
 */
restaurar.patch = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::restaurar
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:145
 * @route '/seguridad/usuarios/{usuario}/restaurar'
 */
    const restaurarForm = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::restaurar
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:145
 * @route '/seguridad/usuarios/{usuario}/restaurar'
 */
        restaurarForm.patch = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::eliminarDefinitivo
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:155
 * @route '/seguridad/usuarios/{usuario}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/seguridad/usuarios/{usuario}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::eliminarDefinitivo
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:155
 * @route '/seguridad/usuarios/{usuario}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: args.usuario,
                }

    return eliminarDefinitivo.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::eliminarDefinitivo
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:155
 * @route '/seguridad/usuarios/{usuario}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::eliminarDefinitivo
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:155
 * @route '/seguridad/usuarios/{usuario}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::eliminarDefinitivo
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:155
 * @route '/seguridad/usuarios/{usuario}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { usuario: string | number } | [usuario: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/seguridad/usuarios',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::index
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:44
 * @route '/seguridad/usuarios'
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/seguridad/usuarios/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::create
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:71
 * @route '/seguridad/usuarios/create'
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::store
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:117
 * @route '/seguridad/usuarios'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/seguridad/usuarios',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::store
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:117
 * @route '/seguridad/usuarios'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::store
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:117
 * @route '/seguridad/usuarios'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::store
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:117
 * @route '/seguridad/usuarios'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::store
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:117
 * @route '/seguridad/usuarios'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
export const show = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/seguridad/usuarios/{usuario}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
show.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return show.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
show.get = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
show.head = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
    const showForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
        showForm.get = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::show
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:76
 * @route '/seguridad/usuarios/{usuario}'
 */
        showForm.head = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
export const edit = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/seguridad/usuarios/{usuario}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
edit.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return edit.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
edit.get = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
edit.head = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
    const editForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
        editForm.get = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::edit
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:88
 * @route '/seguridad/usuarios/{usuario}/edit'
 */
        editForm.head = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
export const update = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/seguridad/usuarios/{usuario}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
update.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return update.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
update.put = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
update.patch = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
    const updateForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
        updateForm.put = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::update
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:126
 * @route '/seguridad/usuarios/{usuario}'
 */
        updateForm.patch = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::destroy
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:136
 * @route '/seguridad/usuarios/{usuario}'
 */
export const destroy = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/seguridad/usuarios/{usuario}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::destroy
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:136
 * @route '/seguridad/usuarios/{usuario}'
 */
destroy.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return destroy.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::destroy
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:136
 * @route '/seguridad/usuarios/{usuario}'
 */
destroy.delete = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::destroy
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:136
 * @route '/seguridad/usuarios/{usuario}'
 */
    const destroyForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::destroy
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:136
 * @route '/seguridad/usuarios/{usuario}'
 */
        destroyForm.delete = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Seguridad\UsuariosController::asignarRoles
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:177
 * @route '/seguridad/usuarios/{usuario}/roles'
 */
export const asignarRoles = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: asignarRoles.url(args, options),
    method: 'put',
})

asignarRoles.definition = {
    methods: ["put"],
    url: '/seguridad/usuarios/{usuario}/roles',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::asignarRoles
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:177
 * @route '/seguridad/usuarios/{usuario}/roles'
 */
asignarRoles.url = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { usuario: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { usuario: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    usuario: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        usuario: typeof args.usuario === 'object'
                ? args.usuario.id
                : args.usuario,
                }

    return asignarRoles.definition.url
            .replace('{usuario}', parsedArgs.usuario.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\UsuariosController::asignarRoles
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:177
 * @route '/seguridad/usuarios/{usuario}/roles'
 */
asignarRoles.put = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: asignarRoles.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::asignarRoles
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:177
 * @route '/seguridad/usuarios/{usuario}/roles'
 */
    const asignarRolesForm = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: asignarRoles.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\UsuariosController::asignarRoles
 * @see app/Http/Controllers/Seguridad/UsuariosController.php:177
 * @route '/seguridad/usuarios/{usuario}/roles'
 */
        asignarRolesForm.put = (args: { usuario: number | { id: number } } | [usuario: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: asignarRoles.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    asignarRoles.form = asignarRolesForm
const usuarios = {
    trashed: Object.assign(trashed, trashed),
sincronizarEntra: Object.assign(sincronizarEntra, sincronizarEntra),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
restaurar: Object.assign(restaurar, restaurar),
eliminarDefinitivo: Object.assign(eliminarDefinitivo, eliminarDefinitivo),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
asignarRoles: Object.assign(asignarRoles, asignarRoles),
}

export default usuarios