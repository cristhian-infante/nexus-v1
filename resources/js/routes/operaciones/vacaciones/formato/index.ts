import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subir
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
export const subir = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subir.url(args, options),
    method: 'post',
})

subir.definition = {
    methods: ["post"],
    url: '/operaciones/vacaciones/{vacacion}/formato',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subir
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
subir.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return subir.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subir
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
subir.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subir.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subir
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
    const subirForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: subir.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::subir
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:76
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        subirForm.post = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: subir.url(args, options),
            method: 'post',
        })
    
    subir.form = subirForm
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
export const descargar = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargar.url(args, options),
    method: 'get',
})

descargar.definition = {
    methods: ["get","head"],
    url: '/operaciones/vacaciones/{vacacion}/formato',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargar.url = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { vacacion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { vacacion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    vacacion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        vacacion: typeof args.vacacion === 'object'
                ? args.vacacion.id
                : args.vacacion,
                }

    return descargar.definition.url
            .replace('{vacacion}', parsedArgs.vacacion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargar.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: descargar.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
descargar.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: descargar.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
    const descargarForm = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: descargar.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        descargarForm.get = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargar.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Operaciones\VacacionesController::descargar
 * @see app/Http/Controllers/Operaciones/VacacionesController.php:138
 * @route '/operaciones/vacaciones/{vacacion}/formato'
 */
        descargarForm.head = (args: { vacacion: number | { id: number } } | [vacacion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: descargar.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    descargar.form = descargarForm
const formato = {
    subir: Object.assign(subir, subir),
descargar: Object.assign(descargar, descargar),
}

export default formato