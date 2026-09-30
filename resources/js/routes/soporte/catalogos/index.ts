import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import categorias from './categorias'
import modulos from './modulos'
import aplicaciones from './aplicaciones'
import zonas from './zonas'
import sedes from './sedes'
import tecnicos from './tecnicos'
import slas from './slas'
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/soporte/catalogos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Tickets\CatalogoController::index
 * @see app/Http/Controllers/Tickets/CatalogoController.php:45
 * @route '/soporte/catalogos'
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
const catalogos = {
    index: Object.assign(index, index),
categorias: Object.assign(categorias, categorias),
modulos: Object.assign(modulos, modulos),
aplicaciones: Object.assign(aplicaciones, aplicaciones),
zonas: Object.assign(zonas, zonas),
sedes: Object.assign(sedes, sedes),
tecnicos: Object.assign(tecnicos, tecnicos),
slas: Object.assign(slas, slas),
}

export default catalogos