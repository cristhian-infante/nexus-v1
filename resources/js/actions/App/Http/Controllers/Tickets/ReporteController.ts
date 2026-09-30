import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/reportes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\ReporteController::index
 * @see app/Http/Controllers/Tickets/ReporteController.php:38
 * @route '/soporte/reportes'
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
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
export const exportar = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportar.url(options),
    method: 'get',
})

exportar.definition = {
    methods: ["get","head"],
    url: '/soporte/reportes/excel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
exportar.url = (options?: RouteQueryOptions) => {
    return exportar.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
exportar.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportar.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
exportar.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportar.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
    const exportarForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportar.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
        exportarForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportar.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\ReporteController::exportar
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
        exportarForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportar.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportar.form = exportarForm
const ReporteController = { index, exportar }

export default ReporteController