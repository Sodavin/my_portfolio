import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\ReorderController::store
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/portfolio/reorder',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\ReorderController::store
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ReorderController::store
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\ReorderController::store
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ReorderController::store
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const ReorderController = { store }

export default ReorderController