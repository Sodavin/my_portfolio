import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::store
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:14
 * @route '/portfolio/experiences'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/portfolio/experiences',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::store
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:14
 * @route '/portfolio/experiences'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::store
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:14
 * @route '/portfolio/experiences'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::store
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:14
 * @route '/portfolio/experiences'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::store
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:14
 * @route '/portfolio/experiences'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::update
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:28
 * @route '/portfolio/experiences/{workExperience}'
 */
export const update = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/portfolio/experiences/{workExperience}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::update
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:28
 * @route '/portfolio/experiences/{workExperience}'
 */
update.url = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { workExperience: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { workExperience: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    workExperience: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        workExperience: typeof args.workExperience === 'object'
                ? args.workExperience.id
                : args.workExperience,
                }

    return update.definition.url
            .replace('{workExperience}', parsedArgs.workExperience.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::update
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:28
 * @route '/portfolio/experiences/{workExperience}'
 */
update.patch = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::update
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:28
 * @route '/portfolio/experiences/{workExperience}'
 */
    const updateForm = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::update
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:28
 * @route '/portfolio/experiences/{workExperience}'
 */
        updateForm.patch = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::destroy
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:37
 * @route '/portfolio/experiences/{workExperience}'
 */
export const destroy = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/portfolio/experiences/{workExperience}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::destroy
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:37
 * @route '/portfolio/experiences/{workExperience}'
 */
destroy.url = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { workExperience: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { workExperience: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    workExperience: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        workExperience: typeof args.workExperience === 'object'
                ? args.workExperience.id
                : args.workExperience,
                }

    return destroy.definition.url
            .replace('{workExperience}', parsedArgs.workExperience.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::destroy
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:37
 * @route '/portfolio/experiences/{workExperience}'
 */
destroy.delete = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::destroy
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:37
 * @route '/portfolio/experiences/{workExperience}'
 */
    const destroyForm = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\WorkExperienceController::destroy
 * @see app/Http/Controllers/Portfolio/WorkExperienceController.php:37
 * @route '/portfolio/experiences/{workExperience}'
 */
        destroyForm.delete = (args: { workExperience: number | { id: number } } | [workExperience: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const experiences = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default experiences