import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\AnalyticsController::store
 * @see app/Http/Controllers/Portfolio/AnalyticsController.php:15
 * @route '/analytics/track'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/analytics/track',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\AnalyticsController::store
 * @see app/Http/Controllers/Portfolio/AnalyticsController.php:15
 * @route '/analytics/track'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\AnalyticsController::store
 * @see app/Http/Controllers/Portfolio/AnalyticsController.php:15
 * @route '/analytics/track'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\AnalyticsController::store
 * @see app/Http/Controllers/Portfolio/AnalyticsController.php:15
 * @route '/analytics/track'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\AnalyticsController::store
 * @see app/Http/Controllers/Portfolio/AnalyticsController.php:15
 * @route '/analytics/track'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const AnalyticsController = { store }

export default AnalyticsController