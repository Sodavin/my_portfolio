import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\ProjectController::store
 * @see app/Http/Controllers/Portfolio/ProjectController.php:19
 * @route '/portfolio/projects'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/portfolio/projects',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::store
 * @see app/Http/Controllers/Portfolio/ProjectController.php:19
 * @route '/portfolio/projects'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::store
 * @see app/Http/Controllers/Portfolio/ProjectController.php:19
 * @route '/portfolio/projects'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\ProjectController::store
 * @see app/Http/Controllers/Portfolio/ProjectController.php:19
 * @route '/portfolio/projects'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ProjectController::store
 * @see app/Http/Controllers/Portfolio/ProjectController.php:19
 * @route '/portfolio/projects'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Portfolio\ProjectController::update
 * @see app/Http/Controllers/Portfolio/ProjectController.php:60
 * @route '/portfolio/projects/{project}'
 */
export const update = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/portfolio/projects/{project}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::update
 * @see app/Http/Controllers/Portfolio/ProjectController.php:60
 * @route '/portfolio/projects/{project}'
 */
update.url = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { project: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { project: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    project: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        project: typeof args.project === 'object'
                ? args.project.id
                : args.project,
                }

    return update.definition.url
            .replace('{project}', parsedArgs.project.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::update
 * @see app/Http/Controllers/Portfolio/ProjectController.php:60
 * @route '/portfolio/projects/{project}'
 */
update.patch = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Portfolio\ProjectController::update
 * @see app/Http/Controllers/Portfolio/ProjectController.php:60
 * @route '/portfolio/projects/{project}'
 */
    const updateForm = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ProjectController::update
 * @see app/Http/Controllers/Portfolio/ProjectController.php:60
 * @route '/portfolio/projects/{project}'
 */
        updateForm.patch = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Portfolio\ProjectController::destroy
 * @see app/Http/Controllers/Portfolio/ProjectController.php:95
 * @route '/portfolio/projects/{project}'
 */
export const destroy = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/portfolio/projects/{project}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::destroy
 * @see app/Http/Controllers/Portfolio/ProjectController.php:95
 * @route '/portfolio/projects/{project}'
 */
destroy.url = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { project: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { project: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    project: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        project: typeof args.project === 'object'
                ? args.project.id
                : args.project,
                }

    return destroy.definition.url
            .replace('{project}', parsedArgs.project.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ProjectController::destroy
 * @see app/Http/Controllers/Portfolio/ProjectController.php:95
 * @route '/portfolio/projects/{project}'
 */
destroy.delete = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Portfolio\ProjectController::destroy
 * @see app/Http/Controllers/Portfolio/ProjectController.php:95
 * @route '/portfolio/projects/{project}'
 */
    const destroyForm = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ProjectController::destroy
 * @see app/Http/Controllers/Portfolio/ProjectController.php:95
 * @route '/portfolio/projects/{project}'
 */
        destroyForm.delete = (args: { project: number | { id: number } } | [project: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::checkStatus
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
export const checkStatus = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkStatus.url(options),
    method: 'post',
})

checkStatus.definition = {
    methods: ["post"],
    url: '/portfolio/projects/check-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::checkStatus
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
checkStatus.url = (options?: RouteQueryOptions) => {
    return checkStatus.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::checkStatus
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
checkStatus.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkStatus.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::checkStatus
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
    const checkStatusForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: checkStatus.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\DeploymentStatusController::checkStatus
 * @see app/Http/Controllers/Portfolio/DeploymentStatusController.php:17
 * @route '/portfolio/projects/check-status'
 */
        checkStatusForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: checkStatus.url(options),
            method: 'post',
        })
    
    checkStatus.form = checkStatusForm
const projects = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
checkStatus: Object.assign(checkStatus, checkStatus),
}

export default projects