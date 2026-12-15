import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Portfolio\CertificateController::store
 * @see app/Http/Controllers/Portfolio/CertificateController.php:17
 * @route '/portfolio/certificates'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/portfolio/certificates',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::store
 * @see app/Http/Controllers/Portfolio/CertificateController.php:17
 * @route '/portfolio/certificates'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::store
 * @see app/Http/Controllers/Portfolio/CertificateController.php:17
 * @route '/portfolio/certificates'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\CertificateController::store
 * @see app/Http/Controllers/Portfolio/CertificateController.php:17
 * @route '/portfolio/certificates'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\CertificateController::store
 * @see app/Http/Controllers/Portfolio/CertificateController.php:17
 * @route '/portfolio/certificates'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Portfolio\CertificateController::update
 * @see app/Http/Controllers/Portfolio/CertificateController.php:41
 * @route '/portfolio/certificates/{certificate}'
 */
export const update = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/portfolio/certificates/{certificate}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::update
 * @see app/Http/Controllers/Portfolio/CertificateController.php:41
 * @route '/portfolio/certificates/{certificate}'
 */
update.url = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { certificate: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { certificate: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    certificate: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        certificate: typeof args.certificate === 'object'
                ? args.certificate.id
                : args.certificate,
                }

    return update.definition.url
            .replace('{certificate}', parsedArgs.certificate.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::update
 * @see app/Http/Controllers/Portfolio/CertificateController.php:41
 * @route '/portfolio/certificates/{certificate}'
 */
update.patch = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Portfolio\CertificateController::update
 * @see app/Http/Controllers/Portfolio/CertificateController.php:41
 * @route '/portfolio/certificates/{certificate}'
 */
    const updateForm = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\CertificateController::update
 * @see app/Http/Controllers/Portfolio/CertificateController.php:41
 * @route '/portfolio/certificates/{certificate}'
 */
        updateForm.patch = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Portfolio\CertificateController::destroy
 * @see app/Http/Controllers/Portfolio/CertificateController.php:65
 * @route '/portfolio/certificates/{certificate}'
 */
export const destroy = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/portfolio/certificates/{certificate}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::destroy
 * @see app/Http/Controllers/Portfolio/CertificateController.php:65
 * @route '/portfolio/certificates/{certificate}'
 */
destroy.url = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { certificate: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { certificate: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    certificate: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        certificate: typeof args.certificate === 'object'
                ? args.certificate.id
                : args.certificate,
                }

    return destroy.definition.url
            .replace('{certificate}', parsedArgs.certificate.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\CertificateController::destroy
 * @see app/Http/Controllers/Portfolio/CertificateController.php:65
 * @route '/portfolio/certificates/{certificate}'
 */
destroy.delete = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Portfolio\CertificateController::destroy
 * @see app/Http/Controllers/Portfolio/CertificateController.php:65
 * @route '/portfolio/certificates/{certificate}'
 */
    const destroyForm = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\CertificateController::destroy
 * @see app/Http/Controllers/Portfolio/CertificateController.php:65
 * @route '/portfolio/certificates/{certificate}'
 */
        destroyForm.delete = (args: { certificate: number | { id: number } } | [certificate: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const certificates = {
    store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default certificates