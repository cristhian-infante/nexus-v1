import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Auth\ForcePasswordController::update
 * @see app/Http/Controllers/Auth/ForcePasswordController.php:24
 * @route '/password/force-change'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/password/force-change',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Auth\ForcePasswordController::update
 * @see app/Http/Controllers/Auth/ForcePasswordController.php:24
 * @route '/password/force-change'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Auth\ForcePasswordController::update
 * @see app/Http/Controllers/Auth/ForcePasswordController.php:24
 * @route '/password/force-change'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Auth\ForcePasswordController::update
 * @see app/Http/Controllers/Auth/ForcePasswordController.php:24
 * @route '/password/force-change'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Auth\ForcePasswordController::update
 * @see app/Http/Controllers/Auth/ForcePasswordController.php:24
 * @route '/password/force-change'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const forceChange = {
    update: Object.assign(update, update),
}

export default forceChange