import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/fabricantes/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::trashed
 * @see app/Http/Controllers/Inventario/FabricanteController.php:117
 * @route '/inventario/fabricantes/papelera'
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
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/fabricantes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::index
 * @see app/Http/Controllers/Inventario/FabricanteController.php:33
 * @route '/inventario/fabricantes'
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
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/fabricantes/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::create
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/create'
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
* @see \App\Http\Controllers\Inventario\FabricanteController::store
 * @see app/Http/Controllers/Inventario/FabricanteController.php:49
 * @route '/inventario/fabricantes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/fabricantes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::store
 * @see app/Http/Controllers/Inventario/FabricanteController.php:49
 * @route '/inventario/fabricantes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::store
 * @see app/Http/Controllers/Inventario/FabricanteController.php:49
 * @route '/inventario/fabricantes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::store
 * @see app/Http/Controllers/Inventario/FabricanteController.php:49
 * @route '/inventario/fabricantes'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::store
 * @see app/Http/Controllers/Inventario/FabricanteController.php:49
 * @route '/inventario/fabricantes'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
export const show = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/fabricantes/{fabricante}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
show.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return show.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
show.get = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
show.head = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
    const showForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
        showForm.get = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::show
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}'
 */
        showForm.head = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
export const edit = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/fabricantes/{fabricante}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
edit.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return edit.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
edit.get = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
edit.head = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
    const editForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
        editForm.get = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::edit
 * @see app/Http/Controllers/Inventario/FabricanteController.php:0
 * @route '/inventario/fabricantes/{fabricante}/edit'
 */
        editForm.head = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
export const update = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/fabricantes/{fabricante}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
update.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return update.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
update.put = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
update.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
    const updateForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
        updateForm.put = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::update
 * @see app/Http/Controllers/Inventario/FabricanteController.php:76
 * @route '/inventario/fabricantes/{fabricante}'
 */
        updateForm.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::destroy
 * @see app/Http/Controllers/Inventario/FabricanteController.php:102
 * @route '/inventario/fabricantes/{fabricante}'
 */
export const destroy = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/fabricantes/{fabricante}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::destroy
 * @see app/Http/Controllers/Inventario/FabricanteController.php:102
 * @route '/inventario/fabricantes/{fabricante}'
 */
destroy.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return destroy.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::destroy
 * @see app/Http/Controllers/Inventario/FabricanteController.php:102
 * @route '/inventario/fabricantes/{fabricante}'
 */
destroy.delete = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::destroy
 * @see app/Http/Controllers/Inventario/FabricanteController.php:102
 * @route '/inventario/fabricantes/{fabricante}'
 */
    const destroyForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::destroy
 * @see app/Http/Controllers/Inventario/FabricanteController.php:102
 * @route '/inventario/fabricantes/{fabricante}'
 */
        destroyForm.delete = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::toggleStatus
 * @see app/Http/Controllers/Inventario/FabricanteController.php:165
 * @route '/inventario/fabricantes/{fabricante}/cambiar-estado'
 */
export const toggleStatus = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

toggleStatus.definition = {
    methods: ["patch"],
    url: '/inventario/fabricantes/{fabricante}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::toggleStatus
 * @see app/Http/Controllers/Inventario/FabricanteController.php:165
 * @route '/inventario/fabricantes/{fabricante}/cambiar-estado'
 */
toggleStatus.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return toggleStatus.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::toggleStatus
 * @see app/Http/Controllers/Inventario/FabricanteController.php:165
 * @route '/inventario/fabricantes/{fabricante}/cambiar-estado'
 */
toggleStatus.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleStatus.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::toggleStatus
 * @see app/Http/Controllers/Inventario/FabricanteController.php:165
 * @route '/inventario/fabricantes/{fabricante}/cambiar-estado'
 */
    const toggleStatusForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::toggleStatus
 * @see app/Http/Controllers/Inventario/FabricanteController.php:165
 * @route '/inventario/fabricantes/{fabricante}/cambiar-estado'
 */
        toggleStatusForm.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::restore
 * @see app/Http/Controllers/Inventario/FabricanteController.php:139
 * @route '/inventario/fabricantes/{fabricante}/restaurar'
 */
export const restore = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

restore.definition = {
    methods: ["patch"],
    url: '/inventario/fabricantes/{fabricante}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::restore
 * @see app/Http/Controllers/Inventario/FabricanteController.php:139
 * @route '/inventario/fabricantes/{fabricante}/restaurar'
 */
restore.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return restore.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::restore
 * @see app/Http/Controllers/Inventario/FabricanteController.php:139
 * @route '/inventario/fabricantes/{fabricante}/restaurar'
 */
restore.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restore.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::restore
 * @see app/Http/Controllers/Inventario/FabricanteController.php:139
 * @route '/inventario/fabricantes/{fabricante}/restaurar'
 */
    const restoreForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restore.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::restore
 * @see app/Http/Controllers/Inventario/FabricanteController.php:139
 * @route '/inventario/fabricantes/{fabricante}/restaurar'
 */
        restoreForm.patch = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\FabricanteController::forceDelete
 * @see app/Http/Controllers/Inventario/FabricanteController.php:152
 * @route '/inventario/fabricantes/{fabricante}/eliminar-definitivo'
 */
export const forceDelete = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

forceDelete.definition = {
    methods: ["delete"],
    url: '/inventario/fabricantes/{fabricante}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::forceDelete
 * @see app/Http/Controllers/Inventario/FabricanteController.php:152
 * @route '/inventario/fabricantes/{fabricante}/eliminar-definitivo'
 */
forceDelete.url = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { fabricante: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    fabricante: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        fabricante: args.fabricante,
                }

    return forceDelete.definition.url
            .replace('{fabricante}', parsedArgs.fabricante.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\FabricanteController::forceDelete
 * @see app/Http/Controllers/Inventario/FabricanteController.php:152
 * @route '/inventario/fabricantes/{fabricante}/eliminar-definitivo'
 */
forceDelete.delete = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: forceDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\FabricanteController::forceDelete
 * @see app/Http/Controllers/Inventario/FabricanteController.php:152
 * @route '/inventario/fabricantes/{fabricante}/eliminar-definitivo'
 */
    const forceDeleteForm = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: forceDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\FabricanteController::forceDelete
 * @see app/Http/Controllers/Inventario/FabricanteController.php:152
 * @route '/inventario/fabricantes/{fabricante}/eliminar-definitivo'
 */
        forceDeleteForm.delete = (args: { fabricante: string | number } | [fabricante: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: forceDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    forceDelete.form = forceDeleteForm
const FabricanteController = { trashed, index, create, store, show, edit, update, destroy, toggleStatus, restore, forceDelete }

export default FabricanteController