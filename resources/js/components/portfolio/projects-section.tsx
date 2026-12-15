import { useMemo, useState } from 'react';
import {
    Activity,
    ArrowDown,
    ArrowUp,
    ArrowUpRight,
    ExternalLink,
    Eye,
    Github,
    Globe,
    Network,
    Pencil,
    Plus,
    Search,
    Sparkles,
    Star,
    Terminal,
    Trash2,
    X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { Project, SectionMetaEntry } from '@/types';
import { SectionHeader, StaggerItem } from './stagger';

type ProjectsSectionProps = {
    projects: Project[];
    meta?: SectionMetaEntry;
    canEdit: boolean;
    onEditSectionMeta: () => void;
    onPreview: (project: Project) => void;
    onAdd: () => void;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onMove: (project: Project, direction: -1 | 1) => void;
    onSyncGithub?: () => void;
    onCheckStatus?: () => void;
    activeSkillFilter?: string | null;
    onClearSkillFilter?: () => void;
};

function matchesSkillFilter(project: Project, skillName: string): boolean {
    const raw = skillName.toLowerCase();
    const cleanedTokens = raw
        .replace(/[()/,.-]+/g, ' ')
        .split(/\s+/)
        .filter(
            (tok) =>
                tok.length >= 2 &&
                ![
                    'and',
                    'the',
                    'with',
                    'for',
                    'deploy',
                    'rest',
                    'api',
                ].includes(tok),
        );

    const haystack = [
        project.title,
        project.category,
        project.summary,
        project.description,
        ...project.tech_stack,
    ]
        .join(' ')
        .toLowerCase();

    if (haystack.includes(raw)) {
        return true;
    }

    return cleanedTokens.some((token) => haystack.includes(token));
}

export function ProjectsSection({
    projects,
    meta,
    canEdit,
    onEditSectionMeta,
    onPreview,
    onAdd,
    onEdit,
    onDelete,
    onMove,
    activeSkillFilter,
    onClearSkillFilter,
}: ProjectsSectionProps) {
    const { t, tx, localized } = useLanguage();
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = useMemo(() => {
        const unique = Array.from(new Set(projects.map((p) => p.category)));
        return ['All', 'Featured', ...unique];
    }, [projects]);

    const spotlightProjects = useMemo(() => {
        if (
            activeCategory !== 'All' ||
            searchQuery.trim() !== '' ||
            Boolean(activeSkillFilter)
        ) {
            return [];
        }
        return projects.filter((p) => p.is_featured).slice(0, 2);
    }, [projects, activeCategory, searchQuery, activeSkillFilter]);

    const filteredProjects = useMemo(() => {
        const spotlightIds = new Set(spotlightProjects.map((p) => p.id));

        return projects.filter((project) => {
            if (spotlightIds.has(project.id)) {
                return false;
            }

            if (
                activeSkillFilter &&
                !matchesSkillFilter(project, activeSkillFilter)
            ) {
                return false;
            }

            const matchesCategory =
                activeCategory === 'All'
                    ? true
                    : activeCategory === 'Featured'
                      ? project.is_featured
                      : project.category === activeCategory;

            const q = searchQuery.trim().toLowerCase();
            if (!q) {
                return matchesCategory;
            }

            return (
                matchesCategory &&
                (project.title.toLowerCase().includes(q) ||
                    project.summary.toLowerCase().includes(q) ||
                    project.tech_stack.some((tItem) =>
                        tItem.toLowerCase().includes(q),
                    ))
            );
        });
    }, [
        projects,
        spotlightProjects,
        activeCategory,
        searchQuery,
        activeSkillFilter,
    ]);

    const isHidden = meta?.visible === false;
    if (isHidden && !canEdit) {
        return null;
    }

    const categoryLabel = (category: string) => {
        if (category === 'All') {
            return t('all');
        }
        if (category === 'Featured') {
            return t('featured');
        }
        return category;
    };

    const renderStatusBadge = (project: Project) => {
        if (project.last_status_code === null) {
            return null;
        }
        const ok =
            project.last_status_code >= 200 && project.last_status_code < 400;
        return (
            <span
                className={cn(
                    'inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px]',
                    ok
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
                )}
            >
                <Activity className="size-2.5" />
                {ok
                    ? `${project.last_status_code} · ${project.last_latency_ms ?? 0}ms`
                    : 'Offline'}
            </span>
        );
    };

    return (
        <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow={t('projectsEyebrow')}
                title={tx(meta?.title || 'Featured Projects & Live Previews')}
                subtitle={tx(
                    meta?.subtitle ||
                        'Interactive previews of deployed applications, network designs, and source repositories.',
                )}
                canEdit={canEdit}
                isHidden={isHidden}
                onEdit={onEditSectionMeta}
                actions={
                    canEdit ? (
                        <Button
                            type="button"
                            size="sm"
                            onClick={onAdd}
                            className="gap-1.5"
                        >
                            <Plus className="size-4" />
                            {t('addProject')}
                        </Button>
                    ) : undefined
                }
            />

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                'border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors',
                                activeCategory === category
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground',
                            )}
                        >
                            {categoryLabel(category)}
                        </button>
                    ))}
                </div>

                <div className="relative w-full sm:w-68">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t('filterPlaceholder')}
                        className="pl-9 font-mono text-xs"
                    />
                </div>
            </div>

            {activeSkillFilter && (
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border border-primary/40 bg-primary/10 px-4 py-2.5">
                    <span className="font-mono text-xs text-foreground">
                        {t('filteredBySkill')}:{' '}
                        <strong className="text-primary">
                            {activeSkillFilter}
                        </strong>
                    </span>
                    <button
                        type="button"
                        onClick={onClearSkillFilter}
                        className="inline-flex items-center gap-1 border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary"
                    >
                        <X className="size-3" />
                        {t('clearFilter')}
                    </button>
                </div>
            )}

            {spotlightProjects.length > 0 && (
                <div className="mb-10 grid gap-6 lg:grid-cols-2">
                    {spotlightProjects.map((project, index) => {
                        const title = localized(
                            project,
                            'title',
                            project.title,
                        );
                        const summary = localized(
                            project,
                            'summary',
                            project.summary,
                        );

                        return (
                            <StaggerItem key={project.id} index={index}>
                                <article
                                    className={cn(
                                        'group relative flex h-full flex-col overflow-hidden border border-border/80 bg-card transition-colors duration-200 hover:border-primary/60',
                                        !project.is_visible && 'opacity-65',
                                    )}
                                >
                                    <div
                                        onClick={() => onPreview(project)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === 'Enter' ||
                                                e.key === ' '
                                            ) {
                                                e.preventDefault();
                                                onPreview(project);
                                            }
                                        }}
                                        className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-border/70 bg-muted/40"
                                    >
                                        {project.image_url ? (
                                            <img
                                                src={project.image_url}
                                                alt={title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="tech-grid-bg flex h-full w-full flex-col justify-between p-5">
                                                <div className="flex items-center justify-between border border-border/80 bg-background/95 px-3.5 py-2 backdrop-blur-xs">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="size-2.5 bg-rose-400" />
                                                        <span className="size-2.5 bg-amber-400" />
                                                        <span className="size-2.5 bg-emerald-400" />
                                                    </div>
                                                    <span className="ml-2 flex max-w-[230px] items-center gap-1.5 truncate font-mono text-[11px] text-muted-foreground">
                                                        <Globe className="size-3.5 shrink-0 text-emerald-500" />
                                                        <span className="truncate">
                                                            {project.live_url
                                                                ? project.live_url.replace(
                                                                      /^https?:\/\//,
                                                                      '',
                                                                  )
                                                                : project.slug}
                                                        </span>
                                                    </span>
                                                    <ArrowUpRight className="size-3.5 text-primary" />
                                                </div>

                                                <div className="my-auto flex flex-col items-center gap-2 text-center">
                                                    <Badge className="gap-1.5 bg-primary/15 px-3 py-1 font-mono text-xs text-primary hover:bg-primary/20">
                                                        <Sparkles className="size-3.5" />
                                                        {t('featuredCaseStudy')}
                                                    </Badge>
                                                    <p className="max-w-md text-lg font-bold text-foreground">
                                                        {title}
                                                    </p>
                                                    <span className="font-mono text-xs text-muted-foreground">
                                                        {t('clickToPreview')}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-1 flex-col gap-4 p-6">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge
                                                    variant="secondary"
                                                    className="font-mono text-xs"
                                                >
                                                    {project.category}
                                                </Badge>
                                                {project.github_stars !==
                                                    null && (
                                                    <span className="inline-flex items-center gap-1 border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                                                        <Star className="size-2.5 text-amber-400" />
                                                        {project.github_stars}
                                                    </span>
                                                )}
                                                {!project.is_visible && (
                                                    <Badge
                                                        variant="outline"
                                                        className="border-amber-500/40 font-mono text-[10px] text-amber-600 dark:text-amber-300"
                                                    >
                                                        {t('hidden')}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                {renderStatusBadge(project)}
                                                {project.live_url && (
                                                    <span className="inline-flex items-center gap-1.5 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                                        <span className="size-1.5 animate-pulse bg-emerald-500" />
                                                        {t('liveDeployment')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                                                {title}
                                            </h3>
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                {summary}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5">
                                            {project.tech_stack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="border border-border/80 bg-muted/40 px-2.5 py-0.5 font-mono text-xs text-foreground/85"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-4">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="secondary"
                                                onClick={() =>
                                                    onPreview(project)
                                                }
                                                className="gap-1.5 font-mono text-xs"
                                            >
                                                <Eye className="size-3.5" />
                                                {t('livePreview')}
                                            </Button>
                                            {project.live_url && (
                                                <Button
                                                    size="sm"
                                                    asChild
                                                    className="gap-1.5 font-mono text-xs"
                                                >
                                                    <a
                                                        href={project.live_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <ExternalLink className="size-3.5" />
                                                        {t('visitDeploy')}
                                                    </a>
                                                </Button>
                                            )}
                                            {project.repo_url && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    asChild
                                                    className="gap-1.5 font-mono text-xs"
                                                >
                                                    <a
                                                        href={project.repo_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Github className="size-3.5" />
                                                        GitHub
                                                    </a>
                                                </Button>
                                            )}
                                            {canEdit && (
                                                <div className="ml-auto flex items-center gap-1">
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMove(project, -1)
                                                        }
                                                        className="size-7"
                                                        aria-label="Move project up"
                                                    >
                                                        <ArrowUp className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMove(project, 1)
                                                        }
                                                        className="size-7"
                                                        aria-label="Move project down"
                                                    >
                                                        <ArrowDown className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onEdit(project)
                                                        }
                                                        className="h-8 gap-1 px-2.5 text-xs text-primary"
                                                    >
                                                        <Pencil className="size-3" />
                                                        {t('edit')}
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onDelete(project)
                                                        }
                                                        className="h-8 gap-1 px-2.5 text-xs text-destructive"
                                                    >
                                                        <Trash2 className="size-3" />
                                                        {t('delete')}
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            </StaggerItem>
                        );
                    })}
                </div>
            )}

            {filteredProjects.length === 0 && spotlightProjects.length === 0 ? (
                <div className="border border-dashed border-border bg-card/50 p-10 text-center text-sm text-muted-foreground">
                    {t('noMatchingProjects')}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project, index) => {
                        const title = localized(
                            project,
                            'title',
                            project.title,
                        );
                        const summary = localized(
                            project,
                            'summary',
                            project.summary,
                        );
                        const hasTopology = Boolean(
                            project.case_study?.network_topology,
                        );

                        return (
                            <StaggerItem
                                key={project.id}
                                index={index}
                                className="h-full"
                            >
                                <article
                                    className={cn(
                                        'group flex h-full flex-col overflow-hidden border border-border/80 bg-card transition-colors duration-200 hover:border-primary/60',
                                        !project.is_visible && 'opacity-65',
                                    )}
                                >
                                    <div
                                        onClick={() => onPreview(project)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === 'Enter' ||
                                                e.key === ' '
                                            ) {
                                                e.preventDefault();
                                                onPreview(project);
                                            }
                                        }}
                                        className="relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-border/70 bg-muted/40"
                                    >
                                        {project.image_url ? (
                                            <img
                                                src={project.image_url}
                                                alt={title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="tech-grid-bg flex h-full w-full flex-col justify-between p-4">
                                                <div className="flex items-center justify-between border border-border/80 bg-background/90 px-3 py-1.5 backdrop-blur-xs">
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="size-2 bg-rose-400" />
                                                        <span className="size-2 bg-amber-400" />
                                                        <span className="size-2 bg-emerald-400" />
                                                    </div>
                                                    <span className="ml-2 flex max-w-[175px] items-center gap-1 truncate font-mono text-[10px] text-muted-foreground">
                                                        {project.live_url ? (
                                                            <>
                                                                <Globe className="size-3 shrink-0 text-emerald-500" />
                                                                <span className="truncate">
                                                                    {project.live_url.replace(
                                                                        /^https?:\/\//,
                                                                        '',
                                                                    )}
                                                                </span>
                                                            </>
                                                        ) : hasTopology ? (
                                                            <>
                                                                <Network className="size-3 shrink-0 text-primary" />
                                                                <span>
                                                                    Cisco Packet
                                                                    Tracer
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <Terminal className="size-3 shrink-0 text-primary" />
                                                                <span className="truncate">
                                                                    {
                                                                        project.slug
                                                                    }
                                                                </span>
                                                            </>
                                                        )}
                                                    </span>
                                                </div>

                                                <div className="my-auto flex flex-col items-center justify-center gap-1.5 text-center">
                                                    <div className="border border-primary/25 bg-background/90 px-3.5 py-2 backdrop-blur-xs">
                                                        <p className="font-mono text-xs font-semibold text-foreground">
                                                            {project.tech_stack
                                                                .slice(0, 3)
                                                                .join(' · ')}
                                                        </p>
                                                    </div>
                                                    <span className="font-mono text-[11px] text-muted-foreground">
                                                        {t('clickToPreview')}
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-slate-950/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                            <span className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-900">
                                                <Eye className="size-3.5 text-primary" />
                                                {t('preview')}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col gap-3 p-5">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <Badge
                                                variant="secondary"
                                                className="font-mono text-[11px]"
                                            >
                                                {project.category}
                                            </Badge>
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {renderStatusBadge(project)}
                                                {project.github_stars !==
                                                    null && (
                                                    <span className="inline-flex items-center gap-1 border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                                        <Star className="size-2.5 text-amber-400" />
                                                        {project.github_stars}
                                                    </span>
                                                )}
                                                {!project.is_visible && (
                                                    <Badge
                                                        variant="outline"
                                                        className="border-amber-500/40 font-mono text-[10px] text-amber-600 dark:text-amber-300"
                                                    >
                                                        {t('hidden')}
                                                    </Badge>
                                                )}
                                                {project.live_url && (
                                                    <span className="inline-flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                                                        <span className="size-1.5 animate-pulse bg-emerald-500" />
                                                        {t('live')}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <h3 className="line-clamp-1 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                                                {title}
                                            </h3>
                                            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                                {summary}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {project.tech_stack
                                                .slice(0, 4)
                                                .map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="border border-border/80 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-foreground/85"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            {project.tech_stack.length > 4 && (
                                                <span className="border border-border/80 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                                                    +
                                                    {project.tech_stack.length -
                                                        4}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="secondary"
                                                onClick={() =>
                                                    onPreview(project)
                                                }
                                                className="flex-1 gap-1.5 font-mono text-xs"
                                            >
                                                {hasTopology ? (
                                                    <Network className="size-3.5" />
                                                ) : (
                                                    <Eye className="size-3.5" />
                                                )}
                                                {t('preview')}
                                            </Button>
                                            {project.live_url && (
                                                <Button
                                                    size="sm"
                                                    asChild
                                                    className="gap-1.5 font-mono text-xs"
                                                >
                                                    <a
                                                        href={project.live_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <ExternalLink className="size-3.5" />
                                                        {t('deploy')}
                                                    </a>
                                                </Button>
                                            )}
                                            {project.repo_url && (
                                                <Button
                                                    size="icon"
                                                    variant="outline"
                                                    asChild
                                                    className="size-8"
                                                >
                                                    <a
                                                        href={project.repo_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`GitHub repository for ${title}`}
                                                    >
                                                        <Github className="size-3.5" />
                                                    </a>
                                                </Button>
                                            )}
                                        </div>

                                        {canEdit && (
                                            <div className="flex items-center justify-between gap-1.5 border-t border-dashed border-border/70 pt-3">
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMove(project, -1)
                                                        }
                                                        className="size-7"
                                                        aria-label="Move project up"
                                                    >
                                                        <ArrowUp className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMove(project, 1)
                                                        }
                                                        className="size-7"
                                                        aria-label="Move project down"
                                                    >
                                                        <ArrowDown className="size-3.5" />
                                                    </Button>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onEdit(project)
                                                        }
                                                        className="h-7 gap-1 px-2.5 text-xs text-primary hover:bg-primary/10"
                                                    >
                                                        <Pencil className="size-3" />
                                                        {t('edit')}
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onDelete(project)
                                                        }
                                                        className="h-7 gap-1 px-2.5 text-xs text-destructive hover:bg-destructive/10"
                                                    >
                                                        <Trash2 className="size-3" />
                                                        {t('delete')}
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </article>
                            </StaggerItem>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
