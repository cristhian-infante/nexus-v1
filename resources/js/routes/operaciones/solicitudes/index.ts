import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/operaciones/solicitudes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::index
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:19
 * @route '/operaciones/solicitudes'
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
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/operaciones/solicitudes/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::create
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/create'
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
* @see \App\Http\Controllers\Operaciones\SolicitudController::store
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/operaciones/solicitudes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::store
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::store
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::store
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::store
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
export const show = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/operaciones/solicitudes/{solicitude}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
show.url = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitude: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    solicitude: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitude: args.solicitude,
                }

    return show.definition.url
            .replace('{solicitude}', parsedArgs.solicitude.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
show.get = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
show.head = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
    const showForm = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
        showForm.get = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::show
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
        showForm.head = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
export const edit = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/operaciones/solicitudes/{solicitude}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
edit.url = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitude: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    solicitude: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitude: args.solicitude,
                }

    return edit.definition.url
            .replace('{solicitude}', parsedArgs.solicitude.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
edit.get = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
edit.head = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
    const editForm = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
        editForm.get = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::edit
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}/edit'
 */
        editForm.head = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
export const update = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/operaciones/solicitudes/{solicitude}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
update.url = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitude: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    solicitude: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitude: args.solicitude,
                }

    return update.definition.url
            .replace('{solicitude}', parsedArgs.solicitude.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
update.put = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
update.patch = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
    const updateForm = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
        updateForm.put = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::update
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
        updateForm.patch = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Operaciones\SolicitudController::destroy
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
export const destroy = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/operaciones/solicitudes/{solicitude}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::destroy
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
destroy.url = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { solicitude: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    solicitude: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        solicitude: args.solicitude,
                }

    return destroy.definition.url
            .replace('{solicitude}', parsedArgs.solicitude.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\SolicitudController::destroy
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
destroy.delete = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::destroy
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
    const destroyForm = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\SolicitudController::destroy
 * @see app/Http/Controllers/Operaciones/SolicitudController.php:0
 * @route '/operaciones/solicitudes/{solicitude}'
 */
        destroyForm.delete = (args: { solicitude: string | number } | [solicitude: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const solicitudes = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default solicitudes