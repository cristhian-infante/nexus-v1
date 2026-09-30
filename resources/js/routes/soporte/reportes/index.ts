import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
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
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
export const excel = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: excel.url(options),
    method: 'get',
})

excel.definition = {
    methods: ["get","head"],
    url: '/soporte/reportes/excel',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
excel.url = (options?: RouteQueryOptions) => {
    return excel.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
excel.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: excel.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
excel.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: excel.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
    const excelForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: excel.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
        excelForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: excel.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\ReporteController::excel
 * @see app/Http/Controllers/Tickets/ReporteController.php:49
 * @route '/soporte/reportes/excel'
 */
        excelForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: excel.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    excel.form = excelForm
const reportes = {
    index: Object.assign(index, index),
excel: Object.assign(excel, excel),
}

export default reportes