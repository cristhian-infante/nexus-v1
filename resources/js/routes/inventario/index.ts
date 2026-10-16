import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import fabricantes from './fabricantes'
import tipoActivos from './tipo-activos'
import modelos from './modelos'
import equipos from './equipos'
import asignaciones from './asignaciones'
import evidencias from './evidencias'
import actas from './actas'
import firmasUsuarios from './firmas-usuarios'
/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
export const calidadDatos = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calidadDatos.url(options),
    method: 'get',
})

calidadDatos.definition = {
    methods: ["get","head"],
    url: '/inventario/calidad-datos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
calidadDatos.url = (options?: RouteQueryOptions) => {
    return calidadDatos.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
calidadDatos.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: calidadDatos.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
calidadDatos.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: calidadDatos.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
    const calidadDatosForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: calidadDatos.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
        calidadDatosForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calidadDatos.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Inventario\CalidadDatosController::calidadDatos
 * @see app/Http/Controllers/Inventario/CalidadDatosController.php:23
 * @route '/inventario/calidad-datos'
 */
        calidadDatosForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: calidadDatos.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    calidadDatos.form = calidadDatosForm
const inventario = {
    fabricantes: Object.assign(fabricantes, fabricantes),
tipoActivos: Object.assign(tipoActivos, tipoActivos),
modelos: Object.assign(modelos, modelos),
equipos: Object.assign(equipos, equipos),
calidadDatos: Object.assign(calidadDatos, calidadDatos),
asignaciones: Object.assign(asignaciones, asignaciones),
evidencias: Object.assign(evidencias, evidencias),
actas: Object.assign(actas, actas),
firmasUsuarios: Object.assign(firmasUsuarios, firmasUsuarios),
}

export default inventario