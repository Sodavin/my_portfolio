import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../../wayfinder';
/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::store
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:17
 * @route '/portfolio/sections'
 */
export const store = (
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/portfolio/sections',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::store
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:17
 * @route '/portfolio/sections'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options);
};

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::store
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:17
 * @route '/portfolio/sections'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::store
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:17
 * @route '/portfolio/sections'
 */
const storeForm = (
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::store
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:17
 * @route '/portfolio/sections'
 */
storeForm.post = (
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
});

store.form = storeForm;
/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::update
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:42
 * @route '/portfolio/sections/{portfolioSection}'
 */
export const update = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

update.definition = {
    methods: ['patch'],
    url: '/portfolio/sections/{portfolioSection}',
} satisfies RouteDefinition<['patch']>;

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::update
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:42
 * @route '/portfolio/sections/{portfolioSection}'
 */
update.url = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { portfolioSection: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { portfolioSection: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            portfolioSection: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        portfolioSection:
            typeof args.portfolioSection === 'object'
                ? args.portfolioSection.id
                : args.portfolioSection,
    };

    return (
        update.definition.url
            .replace(
                '{portfolioSection}',
                parsedArgs.portfolioSection.toString(),
            )
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::update
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:42
 * @route '/portfolio/sections/{portfolioSection}'
 */
update.patch = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::update
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:42
 * @route '/portfolio/sections/{portfolioSection}'
 */
const updateForm = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::update
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:42
 * @route '/portfolio/sections/{portfolioSection}'
 */
updateForm.patch = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

update.form = updateForm;
/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::destroy
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:66
 * @route '/portfolio/sections/{portfolioSection}'
 */
export const destroy = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

destroy.definition = {
    methods: ['delete'],
    url: '/portfolio/sections/{portfolioSection}',
} satisfies RouteDefinition<['delete']>;

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::destroy
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:66
 * @route '/portfolio/sections/{portfolioSection}'
 */
destroy.url = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { portfolioSection: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { portfolioSection: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            portfolioSection: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        portfolioSection:
            typeof args.portfolioSection === 'object'
                ? args.portfolioSection.id
                : args.portfolioSection,
    };

    return (
        destroy.definition.url
            .replace(
                '{portfolioSection}',
                parsedArgs.portfolioSection.toString(),
            )
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::destroy
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:66
 * @route '/portfolio/sections/{portfolioSection}'
 */
destroy.delete = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::destroy
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:66
 * @route '/portfolio/sections/{portfolioSection}'
 */
const destroyForm = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\Portfolio\PortfolioSectionController::destroy
 * @see app/Http/Controllers/Portfolio/PortfolioSectionController.php:66
 * @route '/portfolio/sections/{portfolioSection}'
 */
destroyForm.delete = (
    args:
        | { portfolioSection: number | { id: number } }
        | [portfolioSection: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

destroy.form = destroyForm;
const sections = {
    store: Object.assign(store, store),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
};

export default sections;
