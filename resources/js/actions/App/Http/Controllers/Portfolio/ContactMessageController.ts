import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::store
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:13
 * @route '/contact'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/contact',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::store
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:13
 * @route '/contact'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::store
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:13
 * @route '/contact'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::store
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:13
 * @route '/contact'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::store
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:13
 * @route '/contact'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::toggleRead
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:22
 * @route '/portfolio/messages/{contactMessage}/toggle-read'
 */
export const toggleRead = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleRead.url(args, options),
    method: 'patch',
})

toggleRead.definition = {
    methods: ["patch"],
    url: '/portfolio/messages/{contactMessage}/toggle-read',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::toggleRead
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:22
 * @route '/portfolio/messages/{contactMessage}/toggle-read'
 */
toggleRead.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { contactMessage: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    contactMessage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        contactMessage: typeof args.contactMessage === 'object'
                ? args.contactMessage.id
                : args.contactMessage,
                }

    return toggleRead.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::toggleRead
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:22
 * @route '/portfolio/messages/{contactMessage}/toggle-read'
 */
toggleRead.patch = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: toggleRead.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::toggleRead
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:22
 * @route '/portfolio/messages/{contactMessage}/toggle-read'
 */
    const toggleReadForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleRead.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::toggleRead
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:22
 * @route '/portfolio/messages/{contactMessage}/toggle-read'
 */
        toggleReadForm.patch = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleRead.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    toggleRead.form = toggleReadForm
/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::destroy
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:31
 * @route '/portfolio/messages/{contactMessage}'
 */
export const destroy = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/portfolio/messages/{contactMessage}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::destroy
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:31
 * @route '/portfolio/messages/{contactMessage}'
 */
destroy.url = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { contactMessage: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { contactMessage: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    contactMessage: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        contactMessage: typeof args.contactMessage === 'object'
                ? args.contactMessage.id
                : args.contactMessage,
                }

    return destroy.definition.url
            .replace('{contactMessage}', parsedArgs.contactMessage.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::destroy
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:31
 * @route '/portfolio/messages/{contactMessage}'
 */
destroy.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::destroy
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:31
 * @route '/portfolio/messages/{contactMessage}'
 */
    const destroyForm = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ContactMessageController::destroy
 * @see app/Http/Controllers/Portfolio/ContactMessageController.php:31
 * @route '/portfolio/messages/{contactMessage}'
 */
        destroyForm.delete = (args: { contactMessage: number | { id: number } } | [contactMessage: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const ContactMessageController = { store, toggleRead, destroy }

export default ContactMessageController