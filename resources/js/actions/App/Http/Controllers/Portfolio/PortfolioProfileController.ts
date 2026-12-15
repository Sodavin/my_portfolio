import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\PortfolioProfileController::update
 * @see app/Http/Controllers/Portfolio/PortfolioProfileController.php:19
 * @route '/portfolio/profile'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/portfolio/profile',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Portfolio\PortfolioProfileController::update
 * @see app/Http/Controllers/Portfolio/PortfolioProfileController.php:19
 * @route '/portfolio/profile'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\PortfolioProfileController::update
 * @see app/Http/Controllers/Portfolio/PortfolioProfileController.php:19
 * @route '/portfolio/profile'
 */
update.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Portfolio\PortfolioProfileController::update
 * @see app/Http/Controllers/Portfolio/PortfolioProfileController.php:19
 * @route '/portfolio/profile'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\PortfolioProfileController::update
 * @see app/Http/Controllers/Portfolio/PortfolioProfileController.php:19
 * @route '/portfolio/profile'
 */
        updateForm.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const PortfolioProfileController = { update }

export default PortfolioProfileController