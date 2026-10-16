import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
const SincronizacionEntraController = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: SincronizacionEntraController.url(options),
    method: 'post',
})

SincronizacionEntraController.definition = {
    methods: ["post"],
    url: '/seguridad/usuarios/sincronizar-entra',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
SincronizacionEntraController.url = (options?: RouteQueryOptions) => {
    return SincronizacionEntraController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
SincronizacionEntraController.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: SincronizacionEntraController.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
    const SincronizacionEntraControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: SincronizacionEntraController.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Seguridad\SincronizacionEntraController::__invoke
 * @see app/Http/Controllers/Seguridad/SincronizacionEntraController.php:22
 * @route '/seguridad/usuarios/sincronizar-entra'
 */
        SincronizacionEntraControllerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: SincronizacionEntraController.url(options),
            method: 'post',
        })
    
    SincronizacionEntraController.form = SincronizacionEntraControllerForm
export default SincronizacionEntraController