import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/modelos/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::trashed
 * @see app/Http/Controllers/Inventario/ModeloController.php:146
 * @route '/inventario/modelos/papelera'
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
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/modelos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::index
 * @see app/Http/Controllers/Inventario/ModeloController.php:32
 * @route '/inventario/modelos'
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
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/modelos/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::create
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/create'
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
* @see \App\Http\Controllers\Inventario\ModeloController::store
 * @see app/Http/Controllers/Inventario/ModeloController.php:72
 * @route '/inventario/modelos'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/modelos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::store
 * @see app/Http/Controllers/Inventario/ModeloController.php:72
 * @route '/inventario/modelos'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::store
 * @see app/Http/Controllers/Inventario/ModeloController.php:72
 * @route '/inventario/modelos'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::store
 * @see app/Http/Controllers/Inventario/ModeloController.php:72
 * @route '/inventario/modelos'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::store
 * @see app/Http/Controllers/Inventario/ModeloController.php:72
 * @route '/inventario/modelos'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
export const show = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/modelos/{modelo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
show.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return show.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
show.get = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
show.head = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
    const showForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
        showForm.get = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::show
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}'
 */
        showForm.head = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
export const edit = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/modelos/{modelo}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
edit.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return edit.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
edit.get = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
edit.head = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
    const editForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
        editForm.get = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::edit
 * @see app/Http/Controllers/Inventario/ModeloController.php:0
 * @route '/inventario/modelos/{modelo}/edit'
 */
        editForm.head = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
export const update = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/modelos/{modelo}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
update.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return update.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
update.put = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
update.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
    const updateForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
        updateForm.put = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\ModeloController::update
 * @see app/Http/Controllers/Inventario/ModeloController.php:101
 * @route '/inventario/modelos/{modelo}'
 */
        updateForm.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::destroy
 * @see app/Http/Controllers/Inventario/ModeloController.php:131
 * @route '/inventario/modelos/{modelo}'
 */
export const destroy = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/modelos/{modelo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::destroy
 * @see app/Http/Controllers/Inventario/ModeloController.php:131
 * @route '/inventario/modelos/{modelo}'
 */
destroy.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return destroy.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::destroy
 * @see app/Http/Controllers/Inventario/ModeloController.php:131
 * @route '/inventario/modelos/{modelo}'
 */
destroy.delete = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::destroy
 * @see app/Http/Controllers/Inventario/ModeloController.php:131
 * @route '/inventario/modelos/{modelo}'
 */
    const destroyForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::destroy
 * @see app/Http/Controllers/Inventario/ModeloController.php:131
 * @route '/inventario/modelos/{modelo}'
 */
        destroyForm.delete = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::cambiarEstado
 * @see app/Http/Controllers/Inventario/ModeloController.php:200
 * @route '/inventario/modelos/{modelo}/cambiar-estado'
 */
export const cambiarEstado = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/modelos/{modelo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::cambiarEstado
 * @see app/Http/Controllers/Inventario/ModeloController.php:200
 * @route '/inventario/modelos/{modelo}/cambiar-estado'
 */
cambiarEstado.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return cambiarEstado.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::cambiarEstado
 * @see app/Http/Controllers/Inventario/ModeloController.php:200
 * @route '/inventario/modelos/{modelo}/cambiar-estado'
 */
cambiarEstado.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::cambiarEstado
 * @see app/Http/Controllers/Inventario/ModeloController.php:200
 * @route '/inventario/modelos/{modelo}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::cambiarEstado
 * @see app/Http/Controllers/Inventario/ModeloController.php:200
 * @route '/inventario/modelos/{modelo}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::restaurar
 * @see app/Http/Controllers/Inventario/ModeloController.php:174
 * @route '/inventario/modelos/{modelo}/restaurar'
 */
export const restaurar = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/modelos/{modelo}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::restaurar
 * @see app/Http/Controllers/Inventario/ModeloController.php:174
 * @route '/inventario/modelos/{modelo}/restaurar'
 */
restaurar.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return restaurar.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::restaurar
 * @see app/Http/Controllers/Inventario/ModeloController.php:174
 * @route '/inventario/modelos/{modelo}/restaurar'
 */
restaurar.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::restaurar
 * @see app/Http/Controllers/Inventario/ModeloController.php:174
 * @route '/inventario/modelos/{modelo}/restaurar'
 */
    const restaurarForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::restaurar
 * @see app/Http/Controllers/Inventario/ModeloController.php:174
 * @route '/inventario/modelos/{modelo}/restaurar'
 */
        restaurarForm.patch = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\ModeloController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/ModeloController.php:187
 * @route '/inventario/modelos/{modelo}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/inventario/modelos/{modelo}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\ModeloController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/ModeloController.php:187
 * @route '/inventario/modelos/{modelo}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { modelo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    modelo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        modelo: args.modelo,
                }

    return eliminarDefinitivo.definition.url
            .replace('{modelo}', parsedArgs.modelo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\ModeloController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/ModeloController.php:187
 * @route '/inventario/modelos/{modelo}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\ModeloController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/ModeloController.php:187
 * @route '/inventario/modelos/{modelo}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\ModeloController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/ModeloController.php:187
 * @route '/inventario/modelos/{modelo}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { modelo: string | number } | [modelo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const modelos = {
    trashed: Object.assign(trashed, trashed),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
cambiarEstado: Object.assign(cambiarEstado, cambiarEstado),
restaurar: Object.assign(restaurar, restaurar),
eliminarDefinitivo: Object.assign(eliminarDefinitivo, eliminarDefinitivo),
}

export default modelos