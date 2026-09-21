import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/actas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:43
 * @route '/inventario/actas'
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
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
export const adminIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: adminIndex.url(options),
    method: 'get',
})

adminIndex.definition = {
    methods: ["get","head"],
    url: '/inventario/actas/admin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
adminIndex.url = (options?: RouteQueryOptions) => {
    return adminIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
adminIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: adminIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
adminIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: adminIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
    const adminIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: adminIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
        adminIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: adminIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::adminIndex
 * @see app/Http/Controllers/Actas/ActaController.php:81
 * @route '/inventario/actas/admin'
 */
        adminIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: adminIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    adminIndex.form = adminIndexForm
/**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
export const show = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/inventario/actas/{acta}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
show.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { acta: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { acta: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    acta: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        acta: typeof args.acta === 'object'
                ? args.acta.id
                : args.acta,
                }

    return show.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
show.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
show.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
    const showForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
        showForm.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:127
 * @route '/inventario/actas/{acta}'
 */
        showForm.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:160
 * @route '/inventario/actas/{acta}/aprobar'
 */
export const aprobar = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

aprobar.definition = {
    methods: ["post"],
    url: '/inventario/actas/{acta}/aprobar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:160
 * @route '/inventario/actas/{acta}/aprobar'
 */
aprobar.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { acta: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { acta: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    acta: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        acta: typeof args.acta === 'object'
                ? args.acta.id
                : args.acta,
                }

    return aprobar.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:160
 * @route '/inventario/actas/{acta}/aprobar'
 */
aprobar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:160
 * @route '/inventario/actas/{acta}/aprobar'
 */
    const aprobarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: aprobar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:160
 * @route '/inventario/actas/{acta}/aprobar'
 */
        aprobarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: aprobar.url(args, options),
            method: 'post',
        })
    
    aprobar.form = aprobarForm
/**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:197
 * @route '/inventario/actas/{acta}/rechazar'
 */
export const rechazar = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rechazar.url(args, options),
    method: 'post',
})

rechazar.definition = {
    methods: ["post"],
    url: '/inventario/actas/{acta}/rechazar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:197
 * @route '/inventario/actas/{acta}/rechazar'
 */
rechazar.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { acta: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { acta: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    acta: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        acta: typeof args.acta === 'object'
                ? args.acta.id
                : args.acta,
                }

    return rechazar.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:197
 * @route '/inventario/actas/{acta}/rechazar'
 */
rechazar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rechazar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:197
 * @route '/inventario/actas/{acta}/rechazar'
 */
    const rechazarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rechazar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:197
 * @route '/inventario/actas/{acta}/rechazar'
 */
        rechazarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rechazar.url(args, options),
            method: 'post',
        })
    
    rechazar.form = rechazarForm
/**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:218
 * @route '/inventario/actas/{acta}/regenerar'
 */
export const regenerar = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerar.url(args, options),
    method: 'post',
})

regenerar.definition = {
    methods: ["post"],
    url: '/inventario/actas/{acta}/regenerar',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:218
 * @route '/inventario/actas/{acta}/regenerar'
 */
regenerar.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { acta: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { acta: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    acta: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        acta: typeof args.acta === 'object'
                ? args.acta.id
                : args.acta,
                }

    return regenerar.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:218
 * @route '/inventario/actas/{acta}/regenerar'
 */
regenerar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:218
 * @route '/inventario/actas/{acta}/regenerar'
 */
    const regenerarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: regenerar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:218
 * @route '/inventario/actas/{acta}/regenerar'
 */
        regenerarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: regenerar.url(args, options),
            method: 'post',
        })
    
    regenerar.form = regenerarForm
/**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
export const descargarPdf = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargarPdf.url(args, options),
    method: 'get',
})

descargarPdf.definition = {
    methods: ["get","head"],
    url: '/inventario/actas/{acta}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
descargarPdf.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { acta: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { acta: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    acta: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        acta: typeof args.acta === 'object'
                ? args.acta.id
                : args.acta,
                }

    return descargarPdf.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
descargarPdf.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargarPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
descargarPdf.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: descargarPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
    const descargarPdfForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: descargarPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
        descargarPdfForm.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargarPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::descargarPdf
 * @see app/Http/Controllers/Actas/ActaController.php:244
 * @route '/inventario/actas/{acta}/pdf'
 */
        descargarPdfForm.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargarPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    descargarPdf.form = descargarPdfForm
const ActaController = { index, adminIndex, show, aprobar, rechazar, regenerar, descargarPdf }

export default ActaController