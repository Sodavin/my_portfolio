import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import media from './media'
import contact from './contact'
import analytics from './analytics'
import profile from './profile'
import projects from './projects'
import github from './github'
import skills from './skills'
import educations from './educations'
import experiences from './experiences'
import certificates from './certificates'
import sections from './sections'
import messages from './messages'
/**
* @see \App\Http\Controllers\Portfolio\ReorderController::reorder
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
export const reorder = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

reorder.definition = {
    methods: ["post"],
    url: '/portfolio/reorder',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Portfolio\ReorderController::reorder
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
reorder.url = (options?: RouteQueryOptions) => {
    return reorder.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Portfolio\ReorderController::reorder
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
reorder.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reorder.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Portfolio\ReorderController::reorder
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
    const reorderForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reorder.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Portfolio\ReorderController::reorder
 * @see app/Http/Controllers/Portfolio/ReorderController.php:22
 * @route '/portfolio/reorder'
 */
        reorderForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reorder.url(options),
            method: 'post',
        })
    
    reorder.form = reorderForm
const portfolio = {
    media: Object.assign(media, media),
contact: Object.assign(contact, contact),
analytics: Object.assign(analytics, analytics),
profile: Object.assign(profile, profile),
projects: Object.assign(projects, projects),
github: Object.assign(github, github),
reorder: Object.assign(reorder, reorder),
skills: Object.assign(skills, skills),
educations: Object.assign(educations, educations),
experiences: Object.assign(experiences, experiences),
certificates: Object.assign(certificates, certificates),
sections: Object.assign(sections, sections),
messages: Object.assign(messages, messages),
}

export default portfolio