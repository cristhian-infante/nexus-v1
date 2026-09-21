import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
export const trashed = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})

trashed.definition = {
    methods: ["get","head"],
    url: '/inventario/tipo-activos/papelera',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
trashed.url = (options?: RouteQueryOptions) => {
    return trashed.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
trashed.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: trashed.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
trashed.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: trashed.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
    const trashedForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: trashed.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
 */
        trashedForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: trashed.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::trashed
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:127
 * @route '/inventario/tipo-activos/papelera'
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/tipo-activos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::index
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:30
 * @route '/inventario/tipo-activos'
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/inventario/tipo-activos/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::create
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/create'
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::store
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:58
 * @route '/inventario/tipo-activos'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/tipo-activos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::store
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:58
 * @route '/inventario/tipo-activos'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::store
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:58
 * @route '/inventario/tipo-activos'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::store
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:58
 * @route '/inventario/tipo-activos'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::store
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:58
 * @route '/inventario/tipo-activos'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
export const show = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/tipo-activos/{tipo_activo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
show.url = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo_activo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo_activo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo_activo: args.tipo_activo,
                }

    return show.definition.url
            .replace('{tipo_activo}', parsedArgs.tipo_activo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
show.get = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
show.head = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
    const showForm = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
        showForm.get = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::show
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:0
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
        showForm.head = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
export const edit = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/inventario/tipo-activos/{tipo_activo}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
edit.url = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo_activo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo_activo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo_activo: args.tipo_activo,
                }

    return edit.definition.url
            .replace('{tipo_activo}', parsedArgs.tipo_activo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
edit.get = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
edit.head = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
    const editForm = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
        editForm.get = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::edit
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:80
 * @route '/inventario/tipo-activos/{tipo_activo}/edit'
 */
        editForm.head = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
export const update = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/inventario/tipo-activos/{tipo_activo}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
update.url = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo_activo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo_activo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo_activo: args.tipo_activo,
                }

    return update.definition.url
            .replace('{tipo_activo}', parsedArgs.tipo_activo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
update.put = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
update.patch = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
    const updateForm = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
        updateForm.put = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::update
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:89
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
        updateForm.patch = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::destroy
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:112
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
export const destroy = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/inventario/tipo-activos/{tipo_activo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::destroy
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:112
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
destroy.url = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipo_activo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipo_activo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipo_activo: args.tipo_activo,
                }

    return destroy.definition.url
            .replace('{tipo_activo}', parsedArgs.tipo_activo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::destroy
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:112
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
destroy.delete = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::destroy
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:112
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
    const destroyForm = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::destroy
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:112
 * @route '/inventario/tipo-activos/{tipo_activo}'
 */
        destroyForm.delete = (args: { tipo_activo: string | number } | [tipo_activo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::cambiarEstado
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:176
 * @route '/inventario/tipo-activos/{tipoActivo}/cambiar-estado'
 */
export const cambiarEstado = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

cambiarEstado.definition = {
    methods: ["patch"],
    url: '/inventario/tipo-activos/{tipoActivo}/cambiar-estado',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::cambiarEstado
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:176
 * @route '/inventario/tipo-activos/{tipoActivo}/cambiar-estado'
 */
cambiarEstado.url = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipoActivo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipoActivo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipoActivo: args.tipoActivo,
                }

    return cambiarEstado.definition.url
            .replace('{tipoActivo}', parsedArgs.tipoActivo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::cambiarEstado
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:176
 * @route '/inventario/tipo-activos/{tipoActivo}/cambiar-estado'
 */
cambiarEstado.patch = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cambiarEstado.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::cambiarEstado
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:176
 * @route '/inventario/tipo-activos/{tipoActivo}/cambiar-estado'
 */
    const cambiarEstadoForm = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cambiarEstado.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::cambiarEstado
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:176
 * @route '/inventario/tipo-activos/{tipoActivo}/cambiar-estado'
 */
        cambiarEstadoForm.patch = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::restaurar
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:150
 * @route '/inventario/tipo-activos/{tipoActivo}/restaurar'
 */
export const restaurar = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

restaurar.definition = {
    methods: ["patch"],
    url: '/inventario/tipo-activos/{tipoActivo}/restaurar',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::restaurar
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:150
 * @route '/inventario/tipo-activos/{tipoActivo}/restaurar'
 */
restaurar.url = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipoActivo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipoActivo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipoActivo: args.tipoActivo,
                }

    return restaurar.definition.url
            .replace('{tipoActivo}', parsedArgs.tipoActivo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::restaurar
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:150
 * @route '/inventario/tipo-activos/{tipoActivo}/restaurar'
 */
restaurar.patch = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: restaurar.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::restaurar
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:150
 * @route '/inventario/tipo-activos/{tipoActivo}/restaurar'
 */
    const restaurarForm = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: restaurar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::restaurar
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:150
 * @route '/inventario/tipo-activos/{tipoActivo}/restaurar'
 */
        restaurarForm.patch = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Inventario\TipoActivoController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:163
 * @route '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo'
 */
export const eliminarDefinitivo = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

eliminarDefinitivo.definition = {
    methods: ["delete"],
    url: '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:163
 * @route '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo'
 */
eliminarDefinitivo.url = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tipoActivo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    tipoActivo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tipoActivo: args.tipoActivo,
                }

    return eliminarDefinitivo.definition.url
            .replace('{tipoActivo}', parsedArgs.tipoActivo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\TipoActivoController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:163
 * @route '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo'
 */
eliminarDefinitivo.delete = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: eliminarDefinitivo.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:163
 * @route '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo'
 */
    const eliminarDefinitivoForm = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: eliminarDefinitivo.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\TipoActivoController::eliminarDefinitivo
 * @see app/Http/Controllers/Inventario/TipoActivoController.php:163
 * @route '/inventario/tipo-activos/{tipoActivo}/eliminar-definitivo'
 */
        eliminarDefinitivoForm.delete = (args: { tipoActivo: string | number } | [tipoActivo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: eliminarDefinitivo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    eliminarDefinitivo.form = eliminarDefinitivoForm
const tipoActivos = {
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

export default tipoActivos