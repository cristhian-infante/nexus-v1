import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::index
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:18
 * @route '/operaciones/vacaciones'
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::create
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/create'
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::store
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
export const show = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/{vacacione}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
show.url = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacione: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    vacacione: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacione: args.vacacione,
                }

    return show.definition.url
            .replace('{vacacione}', parsedArgs.vacacione.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
show.get = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
show.head = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
    const showForm = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
        showForm.get = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::show
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
        showForm.head = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
export const edit = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/{vacacione}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
edit.url = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacione: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    vacacione: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacione: args.vacacione,
                }

    return edit.definition.url
            .replace('{vacacione}', parsedArgs.vacacione.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
edit.get = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
edit.head = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
    const editForm = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
        editForm.get = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::edit
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}/edit'
 */
        editForm.head = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
export const update = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/operaciones/vacaciones/{vacacione}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
update.url = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacione: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    vacacione: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacione: args.vacacione,
                }

    return update.definition.url
            .replace('{vacacione}', parsedArgs.vacacione.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
update.put = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
update.patch = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
    const updateForm = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
        updateForm.put = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::update
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
        updateForm.patch = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
export const destroy = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/operaciones/vacaciones/{vacacione}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
destroy.url = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacione: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    vacacione: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacione: args.vacacione,
                }

    return destroy.definition.url
            .replace('{vacacione}', parsedArgs.vacacione.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
destroy.delete = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
    const destroyForm = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::destroy
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:0
 * @route '/operaciones/vacaciones/{vacacione}'
 */
        destroyForm.delete = (args: { vacacione: string | number } | [vacacione: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const vacaciones = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default vacaciones