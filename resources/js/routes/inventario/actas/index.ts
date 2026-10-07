import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import admin from './admin'
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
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
 * @see app/Http/Controllers/Actas/ActaController.php:45
 * @route '/inventario/actas'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
 * @route '/inventario/actas'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
 * @route '/inventario/actas'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
 * @route '/inventario/actas'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
 * @route '/inventario/actas'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::index
 * @see app/Http/Controllers/Actas/ActaController.php:45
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
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:129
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
 * @see app/Http/Controllers/Actas/ActaController.php:129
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
 * @see app/Http/Controllers/Actas/ActaController.php:129
 * @route '/inventario/actas/{acta}'
 */
show.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:129
 * @route '/inventario/actas/{acta}'
 */
show.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:129
 * @route '/inventario/actas/{acta}'
 */
    const showForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:129
 * @route '/inventario/actas/{acta}'
 */
        showForm.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::show
 * @see app/Http/Controllers/Actas/ActaController.php:129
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
 * @see app/Http/Controllers/Actas/ActaController.php:162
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
 * @see app/Http/Controllers/Actas/ActaController.php:162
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
 * @see app/Http/Controllers/Actas/ActaController.php:162
 * @route '/inventario/actas/{acta}/aprobar'
 */
aprobar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: aprobar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:162
 * @route '/inventario/actas/{acta}/aprobar'
 */
    const aprobarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: aprobar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::aprobar
 * @see app/Http/Controllers/Actas/ActaController.php:162
 * @route '/inventario/actas/{acta}/aprobar'
 */
        aprobarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: aprobar.url(args, options),
            method: 'post',
        })
    
    aprobar.form = aprobarForm
/**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:199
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
 * @see app/Http/Controllers/Actas/ActaController.php:199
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
 * @see app/Http/Controllers/Actas/ActaController.php:199
 * @route '/inventario/actas/{acta}/rechazar'
 */
rechazar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rechazar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:199
 * @route '/inventario/actas/{acta}/rechazar'
 */
    const rechazarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rechazar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::rechazar
 * @see app/Http/Controllers/Actas/ActaController.php:199
 * @route '/inventario/actas/{acta}/rechazar'
 */
        rechazarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rechazar.url(args, options),
            method: 'post',
        })
    
    rechazar.form = rechazarForm
/**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:220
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
 * @see app/Http/Controllers/Actas/ActaController.php:220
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
 * @see app/Http/Controllers/Actas/ActaController.php:220
 * @route '/inventario/actas/{acta}/regenerar'
 */
regenerar.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: regenerar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:220
 * @route '/inventario/actas/{acta}/regenerar'
 */
    const regenerarForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: regenerar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::regenerar
 * @see app/Http/Controllers/Actas/ActaController.php:220
 * @route '/inventario/actas/{acta}/regenerar'
 */
        regenerarForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: regenerar.url(args, options),
            method: 'post',
        })
    
    regenerar.form = regenerarForm
/**
* @see \App\Http\Controllers\Inventario\VentaController::anularVenta
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
export const anularVenta = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anularVenta.url(args, options),
    method: 'post',
})

anularVenta.definition = {
    methods: ["post"],
    url: '/inventario/actas/{acta}/anular-venta',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\VentaController::anularVenta
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
anularVenta.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return anularVenta.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\VentaController::anularVenta
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
anularVenta.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anularVenta.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\VentaController::anularVenta
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
    const anularVentaForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: anularVenta.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\VentaController::anularVenta
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
        anularVentaForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: anularVenta.url(args, options),
            method: 'post',
        })
    
    anularVenta.form = anularVentaForm
/**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
export const pdf = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})

pdf.definition = {
    methods: ["get","head"],
    url: '/inventario/actas/{acta}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
pdf.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return pdf.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
pdf.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
pdf.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
    const pdfForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
        pdfForm.get = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Actas\ActaController::pdf
 * @see app/Http/Controllers/Actas/ActaController.php:246
 * @route '/inventario/actas/{acta}/pdf'
 */
        pdfForm.head = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pdf.form = pdfForm
const actas = {
    index: Object.assign(index, index),
admin: Object.assign(admin, admin),
show: Object.assign(show, show),
aprobar: Object.assign(aprobar, aprobar),
rechazar: Object.assign(rechazar, rechazar),
regenerar: Object.assign(regenerar, regenerar),
anularVenta: Object.assign(anularVenta, anularVenta),
pdf: Object.assign(pdf, pdf),
}

export default actas