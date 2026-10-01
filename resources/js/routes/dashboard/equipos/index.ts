import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
export const show = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/dashboard/equipos/{equipo}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
show.url = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
show.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
show.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
    const showForm = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
        showForm.get = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\DashboardController::show
 * @see app/Http/Controllers/DashboardController.php:28
 * @route '/dashboard/equipos/{equipo}'
 */
        showForm.head = (args: { equipo: string | number } | [equipo: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const equipos = {
    show: Object.assign(show, show),
}

export default equipos