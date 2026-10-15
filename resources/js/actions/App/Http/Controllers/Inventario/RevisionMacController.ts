import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/inventario/equipos/revision-mac',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\RevisionMacController::index
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:27
 * @route '/inventario/equipos/revision-mac'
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
* @see \App\Http\Controllers\Inventario\RevisionMacController::update
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:34
 * @route '/inventario/equipos/{equipo}/mac'
 */
export const update = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/inventario/equipos/{equipo}/mac',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::update
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:34
 * @route '/inventario/equipos/{equipo}/mac'
 */
update.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { equipo: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'etiqueta' in args) {
            args = { equipo: args.etiqueta }
        }
    
    if (Array.isArray(args)) {
        args = {
                    equipo: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return update.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\RevisionMacController::update
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:34
 * @route '/inventario/equipos/{equipo}/mac'
 */
update.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Inventario\RevisionMacController::update
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:34
 * @route '/inventario/equipos/{equipo}/mac'
 */
    const updateForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\RevisionMacController::update
 * @see app/Http/Controllers/Inventario/RevisionMacController.php:34
 * @route '/inventario/equipos/{equipo}/mac'
 */
        updateForm.patch = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const RevisionMacController = { index, update }

export default RevisionMacController