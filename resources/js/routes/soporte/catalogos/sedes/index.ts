import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
export const zona = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: zona.url(args, options),
    method: 'patch',
})

zona.definition = {
    methods: ["patch"],
    url: '/soporte/catalogos/sedes/{sede}/zona',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
zona.url = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sede: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sede: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sede: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sede: typeof args.sede === 'object'
                ? args.sede.id
                : args.sede,
                }

    return zona.definition.url
            .replace('{sede}', parsedArgs.sede.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::zona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
zona.patch = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: zona.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::zona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
    const zonaForm = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: zona.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::zona
 * @see app/Http/Controllers/Tickets/CatalogoController.php:166
 * @route '/soporte/catalogos/sedes/{sede}/zona'
 */
        zonaForm.patch = (args: { sede: number | { id: number } } | [sede: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: zona.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    zona.form = zonaForm
const sedes = {
    zona: Object.assign(zona, zona),
}

export default sedes