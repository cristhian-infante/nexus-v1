import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\DashboardController::index
 * @see app/Http/Controllers/DashboardController.php:17
 * @route '/dashboard'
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
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
export const showEquipo = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showEquipo.url(args, options),
    method: 'get',
})

showEquipo.definition = {
    methods: ["get","head"],
    url: '/dashboard/equipos/{equipo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
showEquipo.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: args.equipo,
                }

    return showEquipo.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
showEquipo.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showEquipo.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
showEquipo.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showEquipo.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
    const showEquipoForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showEquipo.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
        showEquipoForm.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showEquipo.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\DashboardController::showEquipo
 * @see app/Http/Controllers/DashboardController.php:26
 * @route '/dashboard/equipos/{equipo}'
 */
        showEquipoForm.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showEquipo.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showEquipo.form = showEquipoForm
const DashboardController = { index, showEquipo }

export default DashboardController