import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/sistemas-operativos/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::trashed
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:129
 * @route '/inventario/sistemas-operativos/papelera'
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/sistemas-operativos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::index
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:31
 * @route '/inventario/sistemas-operativos'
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/sistemas-operativos/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::create
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/create'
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::store
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:58
 * @route '/inventario/sistemas-operativos'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/sistemas-operativos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::store
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:58
 * @route '/inventario/sistemas-operativos'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::store
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:58
 * @route '/inventario/sistemas-operativos'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::store
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:58
 * @route '/inventario/sistemas-operativos'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::store
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:58
 * @route '/inventario/sistemas-operativos'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
export const show = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/sistemas-operativos/{sistemas_operativo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
show.url = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemas_operativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemas_operativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemas_operativo: args.sistemas_operativo,
                }

    return show.definition.url
            .replace('{sistemas_operativo}', parsedArgs.sistemas_operativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
show.get = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
show.head = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
    const showForm = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
        showForm.get = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::show
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:0
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
        showForm.head = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
export const edit = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/sistemas-operativos/{sistemas_operativo}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
edit.url = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemas_operativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemas_operativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemas_operativo: args.sistemas_operativo,
                }

    return edit.definition.url
            .replace('{sistemas_operativo}', parsedArgs.sistemas_operativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
edit.get = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
edit.head = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
    const editForm = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
        editForm.get = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::edit
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:77
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}/edit'
 */
        editForm.head = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
export const update = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/sistemas-operativos/{sistemas_operativo}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
update.url = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemas_operativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemas_operativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemas_operativo: args.sistemas_operativo,
                }

    return update.definition.url
            .replace('{sistemas_operativo}', parsedArgs.sistemas_operativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
update.put = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
update.patch = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
    const updateForm = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
        updateForm.put = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::update
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:85
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
        updateForm.patch = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::destroy
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:115
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
export const destroy = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/sistemas-operativos/{sistemas_operativo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::destroy
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:115
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
destroy.url = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemas_operativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemas_operativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemas_operativo: args.sistemas_operativo,
                }

    return destroy.definition.url
            .replace('{sistemas_operativo}', parsedArgs.sistemas_operativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::destroy
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:115
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
destroy.delete = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::destroy
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:115
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
    const destroyForm = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::destroy
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:115
 * @route '/inventario/sistemas-operativos/{sistemas_operativo}'
 */
        destroyForm.delete = (args: { sistemas_operativo: string | number } | [sistemas_operativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::cambiarEstado
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:177
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado'
 */
export const cambiarEstado = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::cambiarEstado
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:177
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado'
 */
cambiarEstado.url = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemasOperativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemasOperativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemasOperativo: args.sistemasOperativo,
                }

    return cambiarEstado.definition.url
            .replace('{sistemasOperativo}', parsedArgs.sistemasOperativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::cambiarEstado
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:177
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado'
 */
cambiarEstado.patch = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::cambiarEstado
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:177
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::cambiarEstado
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:177
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::restaurar
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:153
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar'
 */
export const restaurar = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::restaurar
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:153
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar'
 */
restaurar.url = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemasOperativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemasOperativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemasOperativo: args.sistemasOperativo,
                }

    return restaurar.definition.url
            .replace('{sistemasOperativo}', parsedArgs.sistemasOperativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::restaurar
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:153
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar'
 */
restaurar.patch = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::restaurar
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:153
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar'
 */
    const restaurarForm = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::restaurar
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:153
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/restaurar'
 */
        restaurarForm.patch = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:165
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:165
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sistemasOperativo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sistemasOperativo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sistemasOperativo: args.sistemasOperativo,
                }

    return eliminarDefinitivo.definition.url
            .replace('{sistemasOperativo}', parsedArgs.sistemasOperativo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:165
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:165
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\SistemasOperativosController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/SistemasOperativosController.php:165
 * @route '/inventario/sistemas-operativos/{sistemasOperativo}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { sistemasOperativo: string | number } | [sistemasOperativo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const sistemasOperativos = {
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

export default sistemasOperativos