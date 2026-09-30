import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
export const candidatos = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: candidatos.url(args, options),
    method: 'get',
})

candidatos.definition = {
    methods: ["get","head"],
    url: '/software/licencias/{licencia}/equipos/candidatos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return candidatos.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: candidatos.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
candidatos.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: candidatos.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
    const candidatosForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: candidatos.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
        candidatosForm.get = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: candidatos.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Software\LicenciaController::candidatos
 * @see app/Http/Controllers/Software/LicenciaController.php:81
 * @route '/software/licencias/{licencia}/equipos/candidatos'
 */
        candidatosForm.head = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: candidatos.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    candidatos.form = candidatosForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::asignar
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
export const asignar = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignar.url(args, options),
    method: 'post',
})

asignar.definition = {
    methods: ["post"],
    url: '/software/licencias/{licencia}/equipos',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::asignar
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
asignar.url = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { licencia: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { licencia: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                }

    return asignar.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::asignar
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
asignar.post = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: asignar.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::asignar
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
    const asignarForm = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: asignar.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::asignar
 * @see app/Http/Controllers/Software/LicenciaController.php:132
 * @route '/software/licencias/{licencia}/equipos'
 */
        asignarForm.post = (args: { licencia: number | { id: number } } | [licencia: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: asignar.url(args, options),
            method: 'post',
        })
    
    asignar.form = asignarForm
/**
* @see \App\Http\Controllers\Software\LicenciaController::liberar
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
export const liberar = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: liberar.url(args, options),
    method: 'delete',
})

liberar.definition = {
    methods: ["delete"],
    url: '/software/licencias/{licencia}/equipos/{equipo}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Software\LicenciaController::liberar
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
liberar.url = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    licencia: args[0],
                    equipo: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        licencia: typeof args.licencia === 'object'
                ? args.licencia.id
                : args.licencia,
                                equipo: typeof args.equipo === 'object'
                ? args.equipo.etiqueta
                : args.equipo,
                }

    return liberar.definition.url
            .replace('{licencia}', parsedArgs.licencia.toString())
            .replace('{equipo}', parsedArgs.equipo.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Software\LicenciaController::liberar
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
liberar.delete = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: liberar.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Software\LicenciaController::liberar
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
    const liberarForm = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: liberar.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Software\LicenciaController::liberar
 * @see app/Http/Controllers/Software/LicenciaController.php:144
 * @route '/software/licencias/{licencia}/equipos/{equipo}'
 */
        liberarForm.delete = (args: { licencia: number | { id: number }, equipo: string | { etiqueta: string } } | [licencia: number | { id: number }, equipo: string | { etiqueta: string } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: liberar.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    liberar.form = liberarForm
const equipos = {
    candidatos: Object.assign(candidatos, candidatos),
asignar: Object.assign(asignar, asignar),
liberar: Object.assign(liberar, liberar),
}

export default equipos