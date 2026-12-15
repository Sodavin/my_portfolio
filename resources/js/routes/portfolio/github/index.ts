import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\GithubSyncController::sync
 * @see app/Http/Controllers/Portfolio/GithubSyncController.php:19
 * @route '/portfolio/github/sync'
 */
export const sync = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

sync.definition = {
    methods: ["post"],
    url: '/portfolio/github/sync',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\GithubSyncController::sync
 * @see app/Http/Controllers/Portfolio/GithubSyncController.php:19
 * @route '/portfolio/github/sync'
 */
sync.url = (options?: RouteQueryOptions) => {
    return sync.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\GithubSyncController::sync
 * @see app/Http/Controllers/Portfolio/GithubSyncController.php:19
 * @route '/portfolio/github/sync'
 */
sync.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sync.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\GithubSyncController::sync
 * @see app/Http/Controllers/Portfolio/GithubSyncController.php:19
 * @route '/portfolio/github/sync'
 */
    const syncForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sync.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\GithubSyncController::sync
 * @see app/Http/Controllers/Portfolio/GithubSyncController.php:19
 * @route '/portfolio/github/sync'
 */
        syncForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sync.url(options),
            method: 'post',
        })
    
    sync.form = syncForm
const github = {
    sync: Object.assign(sync, sync),
}

export default github