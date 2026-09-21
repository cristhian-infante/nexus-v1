import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\TipoCambioController::quickStore
 * @see app/Http/Controllers/Operaciones/TipoCambioController.php:14
 * @route '/operaciones/tipo-cambio/quick-store'
 */
export const quickStore = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: quickStore.url(options),
    method: 'post',
})

quickStore.definition = {
    methods: ["post"],
    url: '/operaciones/tipo-cambio/quick-store',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\TipoCambioController::quickStore
 * @see app/Http/Controllers/Operaciones/TipoCambioController.php:14
 * @route '/operaciones/tipo-cambio/quick-store'
 */
quickStore.url = (options?: RouteQueryOptions) => {
    return quickStore.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\TipoCambioController::quickStore
 * @see app/Http/Controllers/Operaciones/TipoCambioController.php:14
 * @route '/operaciones/tipo-cambio/quick-store'
 */
quickStore.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: quickStore.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\TipoCambioController::quickStore
 * @see app/Http/Controllers/Operaciones/TipoCambioController.php:14
 * @route '/operaciones/tipo-cambio/quick-store'
 */
    const quickStoreForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: quickStore.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\TipoCambioController::quickStore
 * @see app/Http/Controllers/Operaciones/TipoCambioController.php:14
 * @route '/operaciones/tipo-cambio/quick-store'
 */
        quickStoreForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: quickStore.url(options),
            method: 'post',
        })
    
    quickStore.form = quickStoreForm
const tipoCambio = {
    quickStore: Object.assign(quickStore, quickStore),
}

export default tipoCambio