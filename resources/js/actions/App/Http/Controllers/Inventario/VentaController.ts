import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Inventario\VentaController::store
 * @see app/Http/Controllers/Inventario/VentaController.php:29
 * @route '/inventario/equipos/{equipo}/vender'
 */
export const store = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/inventario/equipos/{equipo}/vender',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\VentaController::store
 * @see app/Http/Controllers/Inventario/VentaController.php:29
 * @route '/inventario/equipos/{equipo}/vender'
 */
store.url = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\VentaController::store
 * @see app/Http/Controllers/Inventario/VentaController.php:29
 * @route '/inventario/equipos/{equipo}/vender'
 */
store.post = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\VentaController::store
 * @see app/Http/Controllers/Inventario/VentaController.php:29
 * @route '/inventario/equipos/{equipo}/vender'
 */
    const storeForm = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\VentaController::store
 * @see app/Http/Controllers/Inventario/VentaController.php:29
 * @route '/inventario/equipos/{equipo}/vender'
 */
        storeForm.post = (args: { equipo: string | { etiqueta: string } } | [equipo: string | { etiqueta: string } ] | string | { etiqueta: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Inventario\VentaController::anular
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
export const anular = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anular.url(args, options),
    method: 'post',
})

anular.definition = {
    methods: ["post"],
    url: '/inventario/actas/{acta}/anular-venta',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Inventario\VentaController::anular
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
anular.url = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return anular.definition.url
            .replace('{acta}', parsedArgs.acta.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\VentaController::anular
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
anular.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: anular.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Inventario\VentaController::anular
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
    const anularForm = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: anular.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Inventario\VentaController::anular
 * @see app/Http/Controllers/Inventario/VentaController.php:42
 * @route '/inventario/actas/{acta}/anular-venta'
 */
        anularForm.post = (args: { acta: number | { id: number } } | [acta: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: anular.url(args, options),
            method: 'post',
        })
    
    anular.form = anularForm
const VentaController = { store, anular }

export default VentaController