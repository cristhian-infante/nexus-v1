import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cobertura
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
export const cobertura = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: cobertura.url(args, options),
    method: 'put',
})

cobertura.definition = {
    methods: ["put"],
    url: '/soporte/catalogos/tecnicos/{tecnico}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cobertura
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
cobertura.url = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { tecnico: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { tecnico: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    tecnico: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        tecnico: typeof args.tecnico === 'object'
                ? args.tecnico.id
                : args.tecnico,
                }

    return cobertura.definition.url
            .replace('{tecnico}', parsedArgs.tecnico.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::cobertura
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
cobertura.put = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: cobertura.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::cobertura
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
    const coberturaForm = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cobertura.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::cobertura
 * @see app/Http/Controllers/Tickets/CatalogoController.php:178
 * @route '/soporte/catalogos/tecnicos/{tecnico}'
 */
        coberturaForm.put = (args: { tecnico: number | { id: number } } | [tecnico: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cobertura.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    cobertura.form = coberturaForm
const tecnicos = {
    cobertura: Object.assign(cobertura, cobertura),
}

export default tecnicos