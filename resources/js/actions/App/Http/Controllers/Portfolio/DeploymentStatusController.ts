import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::store
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/portfolio/projects/check-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::store
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::store
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::store
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::store
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const DeploymentStatusController = { store }

export default DeploymentStatusController