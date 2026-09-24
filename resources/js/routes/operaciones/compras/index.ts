import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/operaciones/compras/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::trashed
 * @see app/Http/Controllers/Operaciones/CompraController.php:121
 * @route '/operaciones/compras/papelera'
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
* @see \App\Http\Controllers\Operaciones\CompraController::restore
 * @see app/Http/Controllers/Operaciones/CompraController.php:140
 * @route '/operaciones/compras/{compra}/restore'
 */
export const restore = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

restore.definition = {
    methods: ["post"],
    url: '/operaciones/compras/{compra}/restore',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::restore
 * @see app/Http/Controllers/Operaciones/CompraController.php:140
 * @route '/operaciones/compras/{compra}/restore'
 */
restore.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return restore.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::restore
 * @see app/Http/Controllers/Operaciones/CompraController.php:140
 * @route '/operaciones/compras/{compra}/restore'
 */
restore.post = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: restore.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::restore
 * @see app/Http/Controllers/Operaciones/CompraController.php:140
 * @route '/operaciones/compras/{compra}/restore'
 */
    const restoreForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::restore
 * @see app/Http/Controllers/Operaciones/CompraController.php:140
 * @route '/operaciones/compras/{compra}/restore'
 */
        restoreForm.post = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: restore.url(args, options),
            method: 'post',
        })
    
    restore.form = restoreForm
/**
* @see \App\Http\Controllers\Operaciones\CompraController::forceDelete
 * @see app/Http/Controllers/Operaciones/CompraController.php:148
 * @route '/operaciones/compras/{compra}/force-delete'
 */
export const forceDelete = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

forceDelete.definition = {
    methods: ["delete"],
    url: '/operaciones/compras/{compra}/force-delete',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::forceDelete
 * @see app/Http/Controllers/Operaciones/CompraController.php:148
 * @route '/operaciones/compras/{compra}/force-delete'
 */
forceDelete.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return forceDelete.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::forceDelete
 * @see app/Http/Controllers/Operaciones/CompraController.php:148
 * @route '/operaciones/compras/{compra}/force-delete'
 */
forceDelete.delete = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::forceDelete
 * @see app/Http/Controllers/Operaciones/CompraController.php:148
 * @route '/operaciones/compras/{compra}/force-delete'
 */
    const forceDeleteForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::forceDelete
 * @see app/Http/Controllers/Operaciones/CompraController.php:148
 * @route '/operaciones/compras/{compra}/force-delete'
 */
        forceDeleteForm.delete = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/operaciones/compras',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::index
 * @see app/Http/Controllers/Operaciones/CompraController.php:35
 * @route '/operaciones/compras'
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
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/operaciones/compras/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::create
 * @see app/Http/Controllers/Operaciones/CompraController.php:58
 * @route '/operaciones/compras/create'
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
* @see \App\Http\Controllers\Operaciones\CompraController::store
 * @see app/Http/Controllers/Operaciones/CompraController.php:66
 * @route '/operaciones/compras'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/operaciones/compras',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::store
 * @see app/Http/Controllers/Operaciones/CompraController.php:66
 * @route '/operaciones/compras'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::store
 * @see app/Http/Controllers/Operaciones/CompraController.php:66
 * @route '/operaciones/compras'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::store
 * @see app/Http/Controllers/Operaciones/CompraController.php:66
 * @route '/operaciones/compras'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::store
 * @see app/Http/Controllers/Operaciones/CompraController.php:66
 * @route '/operaciones/compras'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
export const show = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/operaciones/compras/{compra}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
show.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return show.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
show.get = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
show.head = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
    const showForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
        showForm.get = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::show
 * @see app/Http/Controllers/Operaciones/CompraController.php:77
 * @route '/operaciones/compras/{compra}'
 */
        showForm.head = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
export const edit = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/operaciones/compras/{compra}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
edit.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return edit.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
edit.get = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
edit.head = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
    const editForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
        editForm.get = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::edit
 * @see app/Http/Controllers/Operaciones/CompraController.php:91
 * @route '/operaciones/compras/{compra}/edit'
 */
        editForm.head = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
export const update = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/operaciones/compras/{compra}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
update.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return update.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
update.put = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
update.patch = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
    const updateForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
        updateForm.put = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Operaciones\CompraController::update
 * @see app/Http/Controllers/Operaciones/CompraController.php:101
 * @route '/operaciones/compras/{compra}'
 */
        updateForm.patch = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Operaciones\CompraController::destroy
 * @see app/Http/Controllers/Operaciones/CompraController.php:113
 * @route '/operaciones/compras/{compra}'
 */
export const destroy = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/operaciones/compras/{compra}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Operaciones\CompraController::destroy
 * @see app/Http/Controllers/Operaciones/CompraController.php:113
 * @route '/operaciones/compras/{compra}'
 */
destroy.url = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { compra: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'numero_documento' in args) {
            args = { compra: args.numero_documento }
        }
    
    if (Array.isArray(args)) {
        args = {
                    compra: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        compra: typeof args.compra === 'object'
                ? args.compra.numero_documento
                : args.compra,
                }

    return destroy.definition.url
            .replace('{compra}', parsedArgs.compra.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\CompraController::destroy
 * @see app/Http/Controllers/Operaciones/CompraController.php:113
 * @route '/operaciones/compras/{compra}'
 */
destroy.delete = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Operaciones\CompraController::destroy
 * @see app/Http/Controllers/Operaciones/CompraController.php:113
 * @route '/operaciones/compras/{compra}'
 */
    const destroyForm = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\CompraController::destroy
 * @see app/Http/Controllers/Operaciones/CompraController.php:113
 * @route '/operaciones/compras/{compra}'
 */
        destroyForm.delete = (args: { compra: string | { numero_documento: string } } | [compra: string | { numero_documento: string } ] | string | { numero_documento: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const compras = {
    trashed: Object.assign(trashed, trashed),
restore: Object.assign(restore, restore),
forceDelete: Object.assign(forceDelete, forceDelete),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default compras