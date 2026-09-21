import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/antivirus/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::trashed
 * @see app/Http/Controllers/Inventario/AntivirusController.php:109
 * @route '/inventario/antivirus/papelera'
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
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/antivirus',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::index
 * @see app/Http/Controllers/Inventario/AntivirusController.php:30
 * @route '/inventario/antivirus'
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
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/antivirus/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::create
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/create'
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
* @see \App\Http\Controllers\Inventario\AntivirusController::store
 * @see app/Http/Controllers/Inventario/AntivirusController.php:52
 * @route '/inventario/antivirus'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/antivirus',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::store
 * @see app/Http/Controllers/Inventario/AntivirusController.php:52
 * @route '/inventario/antivirus'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::store
 * @see app/Http/Controllers/Inventario/AntivirusController.php:52
 * @route '/inventario/antivirus'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::store
 * @see app/Http/Controllers/Inventario/AntivirusController.php:52
 * @route '/inventario/antivirus'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::store
 * @see app/Http/Controllers/Inventario/AntivirusController.php:52
 * @route '/inventario/antivirus'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
export const show = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/antivirus/{antiviru}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
show.url = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antiviru: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antiviru: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antiviru: args.antiviru,
                }

    return show.definition.url
            .replace('{antiviru}', parsedArgs.antiviru.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
show.get = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
show.head = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
    const showForm = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
        showForm.get = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::show
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}'
 */
        showForm.head = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
export const edit = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/antivirus/{antiviru}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
edit.url = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antiviru: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antiviru: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antiviru: args.antiviru,
                }

    return edit.definition.url
            .replace('{antiviru}', parsedArgs.antiviru.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
edit.get = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
edit.head = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
    const editForm = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
        editForm.get = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::edit
 * @see app/Http/Controllers/Inventario/AntivirusController.php:0
 * @route '/inventario/antivirus/{antiviru}/edit'
 */
        editForm.head = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
export const update = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/antivirus/{antiviru}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
update.url = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antiviru: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antiviru: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antiviru: args.antiviru,
                }

    return update.definition.url
            .replace('{antiviru}', parsedArgs.antiviru.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
update.put = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
update.patch = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
    const updateForm = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
        updateForm.put = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::update
 * @see app/Http/Controllers/Inventario/AntivirusController.php:73
 * @route '/inventario/antivirus/{antiviru}'
 */
        updateForm.patch = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::destroy
 * @see app/Http/Controllers/Inventario/AntivirusController.php:94
 * @route '/inventario/antivirus/{antiviru}'
 */
export const destroy = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/antivirus/{antiviru}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::destroy
 * @see app/Http/Controllers/Inventario/AntivirusController.php:94
 * @route '/inventario/antivirus/{antiviru}'
 */
destroy.url = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antiviru: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antiviru: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antiviru: args.antiviru,
                }

    return destroy.definition.url
            .replace('{antiviru}', parsedArgs.antiviru.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::destroy
 * @see app/Http/Controllers/Inventario/AntivirusController.php:94
 * @route '/inventario/antivirus/{antiviru}'
 */
destroy.delete = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::destroy
 * @see app/Http/Controllers/Inventario/AntivirusController.php:94
 * @route '/inventario/antivirus/{antiviru}'
 */
    const destroyForm = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::destroy
 * @see app/Http/Controllers/Inventario/AntivirusController.php:94
 * @route '/inventario/antivirus/{antiviru}'
 */
        destroyForm.delete = (args: { antiviru: string | number } | [antiviru: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AntivirusController.php:158
 * @route '/inventario/antivirus/{antivirus}/cambiar-estado'
 */
export const cambiarEstado = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/antivirus/{antivirus}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AntivirusController.php:158
 * @route '/inventario/antivirus/{antivirus}/cambiar-estado'
 */
cambiarEstado.url = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antivirus: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antivirus: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antivirus: args.antivirus,
                }

    return cambiarEstado.definition.url
            .replace('{antivirus}', parsedArgs.antivirus.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AntivirusController.php:158
 * @route '/inventario/antivirus/{antivirus}/cambiar-estado'
 */
cambiarEstado.patch = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AntivirusController.php:158
 * @route '/inventario/antivirus/{antivirus}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::cambiarEstado
 * @see app/Http/Controllers/Inventario/AntivirusController.php:158
 * @route '/inventario/antivirus/{antivirus}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::restaurar
 * @see app/Http/Controllers/Inventario/AntivirusController.php:132
 * @route '/inventario/antivirus/{antivirus}/restaurar'
 */
export const restaurar = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/antivirus/{antivirus}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::restaurar
 * @see app/Http/Controllers/Inventario/AntivirusController.php:132
 * @route '/inventario/antivirus/{antivirus}/restaurar'
 */
restaurar.url = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antivirus: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antivirus: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antivirus: args.antivirus,
                }

    return restaurar.definition.url
            .replace('{antivirus}', parsedArgs.antivirus.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::restaurar
 * @see app/Http/Controllers/Inventario/AntivirusController.php:132
 * @route '/inventario/antivirus/{antivirus}/restaurar'
 */
restaurar.patch = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::restaurar
 * @see app/Http/Controllers/Inventario/AntivirusController.php:132
 * @route '/inventario/antivirus/{antivirus}/restaurar'
 */
    const restaurarForm = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::restaurar
 * @see app/Http/Controllers/Inventario/AntivirusController.php:132
 * @route '/inventario/antivirus/{antivirus}/restaurar'
 */
        restaurarForm.patch = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\AntivirusController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AntivirusController.php:145
 * @route '/inventario/antivirus/{antivirus}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/inventario/antivirus/{antivirus}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AntivirusController.php:145
 * @route '/inventario/antivirus/{antivirus}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { antivirus: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    antivirus: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        antivirus: args.antivirus,
                }

    return eliminarDefinitivo.definition.url
            .replace('{antivirus}', parsedArgs.antivirus.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\AntivirusController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AntivirusController.php:145
 * @route '/inventario/antivirus/{antivirus}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\AntivirusController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AntivirusController.php:145
 * @route '/inventario/antivirus/{antivirus}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\AntivirusController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/AntivirusController.php:145
 * @route '/inventario/antivirus/{antivirus}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { antivirus: string | number } | [antivirus: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const antivirus = {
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

export default antivirus