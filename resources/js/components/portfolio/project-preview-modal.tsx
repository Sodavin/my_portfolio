import { Fragment, useEffect, useMemo, useState } from 'react';
import {
    Activity,
    ArrowRight,
    Check,
    Copy,
    Database,
    ExternalLink,
    FileCode2,
    Github,
    Globe,
    Layers,
    Link2,
    Monitor,
    Network,
    RefreshCw,
    Router,
    Server,
    ShieldCheck,
    Smartphone,
    Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

type ProjectPreviewModalProps = {
    project: Project | null;
    onClose: () => void;
};

type ModalTab = 'preview' | 'case_study' | 'architecture' | 'cisco';

type ArchitectureTier = {
    id: string;
    tier: string;
    title: string;
    subtitle: string;
    protocol: string;
    details: string;
    components: string[];
};

function buildProjectArchitecture(project: Project): ArchitectureTier[] {
    const stackLower = project.tech_stack.map((s) => s.toLowerCase());
    const joined =
        `${project.category} ${project.summary} ${project.description} ${stackLower.join(' ')}`.toLowerCase();
    const liveUrl = project.live_url ?? '';
    const isCisco =
        joined.includes('cisco') ||
        joined.includes('vlan') ||
        joined.includes('ospf');
    const isDesktop =
        joined.includes('c#') ||
        joined.includes('winforms') ||
        joined.includes('.net') ||
        joined.includes('desktop');
    const isVercel =
        liveUrl.includes('vercel.app') || joined.includes('vercel');
    const isAaPanel =
        joined.includes('aapanel') ||
        joined.includes('nginx') ||
        joined.includes('vps') ||
        (Boolean(liveUrl) && !isVercel);

    const dbStack = project.tech_stack.filter((s) =>
        /postgres|neon|mysql|sqlite|sql|redis|database|mongodb/i.test(s),
    );
    const backendStack = project.tech_stack.filter((s) =>
        /laravel|django|php|python|node|express|c#|\.net|rest|api|inertia|ospf|vlan/i.test(
            s,
        ),
    );
    const frontendStack = project.tech_stack.filter((s) =>
        /react|typescript|javascript|tailwind|html|css|vite|winforms/i.test(s),
    );

    if (isCisco) {
        return [
            {
                id: 'edge',
                tier: 'Tier 01 // Access Layer',
                title: 'Floor Access Switches & Endpoints',
                subtitle: 'VLAN 10–80 · IEEE 802.1Q',
                protocol: 'DHCP / SSHv2 / Port Security',
                details:
                    'Segments rooms, reception, staff, management, CCTV, and servers into isolated broadcast domains with MAC sticky port security.',
                components:
                    project.tech_stack.length > 0
                        ? project.tech_stack.slice(0, 3)
                        : ['VLAN 802.1Q', 'Port Security'],
            },
            {
                id: 'dist',
                tier: 'Tier 02 // Distribution',
                title: 'Router-on-a-Stick & Inter-VLAN',
                subtitle: 'Sub-interfaces · Gateway Isolation',
                protocol: '802.1Q Trunking',
                details:
                    'Routes inter-department traffic via encapsulated trunk uplinks while keeping guest Wi-Fi isolated from internal server subnets.',
                components: ['Trunk Uplinks', 'SVI / Sub-Interfaces'],
            },
            {
                id: 'core',
                tier: 'Tier 03 // Core Routing',
                title: 'OSPF Area 0 Multi-Router Mesh',
                subtitle: 'Dynamic Failover · Serial /29 Links',
                protocol: 'OSPF Area 0',
                details:
                    'Exchanges dynamic link-state routes across branch routers for fast convergence and resilient enterprise WAN connectivity.',
                components: ['OSPF Area 0', 'Cisco IOS CLI'],
            },
            {
                id: 'services',
                tier: 'Tier 04 // Central Servers',
                title: 'DHCP, Syslog & Management Plane',
                subtitle: 'Hardened SSHv2 Control Plane',
                protocol: 'DHCP Relay / SSH',
                details:
                    'Centralizes IP lease management per VLAN pool alongside role-locked VTY SSH administration.',
                components: ['DHCP Pools', 'SSHv2 ACL'],
            },
        ];
    }

    return [
        {
            id: 'client',
            tier: 'Tier 01 // Client',
            title: isDesktop
                ? 'Desktop Application UI'
                : 'Responsive Browser SPA',
            subtitle:
                frontendStack.slice(0, 3).join(' · ') ||
                'Interactive Client Interface',
            protocol: isDesktop ? 'Native UI Thread' : 'HTTPS / TLS 1.3',
            details: isDesktop
                ? 'Renders native desktop views with local state synchronization and structured form validation.'
                : 'Delivers fast first paint, staggered component transitions, responsive mobile layouts, and bilingual EN/KM support.',
            components:
                frontendStack.length > 0
                    ? frontendStack
                    : ['Browser Client', 'Responsive UI'],
        },
        {
            id: 'edge',
            tier: 'Tier 02 // Edge & Hosting',
            title: isVercel
                ? 'Vercel Serverless Edge'
                : isAaPanel
                  ? 'aaPanel Linux VPS + Nginx'
                  : 'Source & Build Pipeline',
            subtitle: liveUrl
                ? liveUrl.replace(/^https?:\/\//, '')
                : 'CI/CD & Production Runtime',
            protocol: isVercel
                ? 'Edge CDN + Serverless PHP/Node'
                : 'Nginx Reverse Proxy + SSL',
            details: isVercel
                ? 'Serves static Vite assets via global CDN while routing dynamic requests to serverless runtime endpoints.'
                : isAaPanel
                  ? 'Terminates SSL/TLS with Nginx virtual host routing, gzip compression, and process supervision on Linux VPS.'
                  : 'Bundles frontend assets and serves reproducible runtime builds via Git-based deployment.',
            components: isVercel
                ? ['Vercel Edge', 'TLS 1.3', 'Asset CDN']
                : isAaPanel
                  ? ['aaPanel', 'Nginx', 'SSL / HTTPS']
                  : ['Git Repository', 'Build Pipeline'],
        },
        {
            id: 'app',
            tier: 'Tier 03 // Application',
            title:
                backendStack.length > 0
                    ? backendStack.slice(0, 2).join(' + ')
                    : `${project.category} Engine`,
            subtitle: 'Controllers · Validation · Auth',
            protocol: 'REST / Inertia / Session Guard',
            details:
                'Handles strict input validation, role-based access control, file media storage, and structured JSON/Inertia responses.',
            components:
                backendStack.length > 0
                    ? backendStack
                    : project.tech_stack.slice(0, 3),
        },
        {
            id: 'data',
            tier: 'Tier 04 // Data Layer',
            title:
                dbStack.length > 0 ? dbStack.join(' / ') : 'Relational Storage',
            subtitle: 'Indexed Schema & Migrations',
            protocol: 'Parameterized ORM Queries',
            details:
                'Persists normalized relational entities with indexed lookups, foreign key integrity, and transaction-safe writes.',
            components:
                dbStack.length > 0 ? dbStack : ['Relational DB', 'ORM Schema'],
        },
    ];
}

export function ProjectPreviewModal({
    project,
    onClose,
}: ProjectPreviewModalProps) {
    const { t, localized } = useLanguage();
    const [copiedText, copy] = useClipboard();
    const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
    const [iframeLoading, setIframeLoading] = useState(true);
    const [reloadKey, setReloadKey] = useState(0);
    const [activeTab, setActiveTab] = useState<ModalTab>('preview');
    const [selectedTierId, setSelectedTierId] = useState<string>('client');
    const [selectedGalleryImage, setSelectedGalleryImage] = useState<
        string | null
    >(null);

    const hasCiscoTopology = Boolean(project?.case_study?.network_topology);
    const hasCaseStudy = Boolean(
        project?.case_study?.problem ||
        project?.case_study?.solution ||
        project?.case_study?.outcome ||
        (project?.case_study?.gallery?.length ?? 0) > 0,
    );

    const architectureTiers = useMemo(
        () => (project ? buildProjectArchitecture(project) : []),
        [project],
    );

    useEffect(() => {
        if (project) {
            setIframeLoading(true);
            setSelectedGalleryImage(null);
            const firstTierId =
                buildProjectArchitecture(project)[0]?.id ?? 'client';
            setSelectedTierId(firstTierId);
            if (project.case_study?.network_topology && !project.live_url) {
                setActiveTab('cisco');
            } else {
                setActiveTab('preview');
            }
        }
    }, [project]);

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            onClose();
        }
    };

    if (!project) {
        return null;
    }

    const hasLiveUrl = Boolean(project.live_url);
    const title = localized(project, 'title', project.title);
    const summary = localized(project, 'summary', project.summary);
    const description = localized(project, 'description', project.description);
    const topology = project.case_study?.network_topology;
    const gallery = project.case_study?.gallery ?? [];
    const directProjectUrl =
        typeof window !== 'undefined'
            ? `${window.location.origin}/?project=${project.slug}`
            : `/?project=${project.slug}`;
    const isLinkCopied = copiedText === directProjectUrl;
    const selectedTier =
        architectureTiers.find((tier) => tier.id === selectedTierId) ??
        architectureTiers[0];

    const isHealthy =
        project.last_status_code !== null &&
        project.last_status_code >= 200 &&
        project.last_status_code < 400;

    return (
        <Dialog open={Boolean(project)} onOpenChange={handleOpenChange}>
            <DialogContent className="flex max-h-[92vh] max-w-5xl flex-col gap-0 overflow-hidden border-border/80 bg-card p-0 sm:max-w-5xl">
                <DialogHeader className="border-b border-border/70 px-6 py-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 pr-8">
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <Badge
                                    variant="secondary"
                                    className="font-mono text-xs"
                                >
                                    {project.category}
                                </Badge>
                                {project.is_featured && (
                                    <Badge className="gap-1 bg-primary/15 font-mono text-xs text-primary hover:bg-primary/20">
                                        <Sparkles className="size-3" />
                                        Case Study
                                    </Badge>
                                )}
                                {hasLiveUrl && (
                                    <span className="inline-flex items-center gap-1.5 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                        <span className="size-1.5 animate-pulse bg-emerald-500" />
                                        {t('liveDeployment')}
                                    </span>
                                )}
                                {project.last_status_code !== null && (
                                    <span
                                        className={cn(
                                            'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[11px]',
                                            isHealthy
                                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                                                : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
                                        )}
                                    >
                                        <Activity className="size-3" />
                                        {isHealthy
                                            ? `${project.last_status_code} OK · ${project.last_latency_ms ?? 0}ms`
                                            : 'Offline'}
                                    </span>
                                )}
                            </div>
                            <DialogTitle className="text-xl font-bold">
                                {title}
                            </DialogTitle>
                            <DialogDescription className="text-sm">
                                {summary}
                            </DialogDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => void copy(directProjectUrl)}
                                className="gap-1.5 font-mono text-xs"
                            >
                                {isLinkCopied ? (
                                    <>
                                        <Check className="size-3.5 text-emerald-500" />
                                        {t('copied')}
                                    </>
                                ) : (
                                    <>
                                        <Link2 className="size-3.5" />
                                        {t('copyProjectLink')}
                                    </>
                                )}
                            </Button>
                            {project.repo_url && (
                                <Button variant="outline" size="sm" asChild>
                                    <a
                                        href={project.repo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gap-1.5"
                                    >
                                        <Github className="size-4" />
                                        {t('sourceCode')}
                                    </a>
                                </Button>
                            )}
                            {project.live_url && (
                                <Button size="sm" asChild>
                                    <a
                                        href={project.live_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gap-1.5"
                                    >
                                        <ExternalLink className="size-4" />
                                        {t('openLiveSite')}
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Modal Sub-Tabs */}
                    <div className="flex flex-wrap gap-2 pt-3">
                        <button
                            type="button"
                            onClick={() => setActiveTab('preview')}
                            className={cn(
                                'border px-3 py-1 font-mono text-xs transition-colors',
                                activeTab === 'preview'
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground',
                            )}
                        >
                            {t('tabPreview')}
                        </button>
                        {hasCaseStudy && (
                            <button
                                type="button"
                                onClick={() => setActiveTab('case_study')}
                                className={cn(
                                    'border px-3 py-1 font-mono text-xs transition-colors',
                                    activeTab === 'case_study'
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {t('tabCaseStudy')}
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setActiveTab('architecture')}
                            className={cn(
                                'inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-xs transition-colors',
                                activeTab === 'architecture'
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground',
                            )}
                        >
                            <Server className="size-3.5" />
                            {t('tabArchitecture')}
                        </button>
                        {hasCiscoTopology && (
                            <button
                                type="button"
                                onClick={() => setActiveTab('cisco')}
                                className={cn(
                                    'inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-xs transition-colors',
                                    activeTab === 'cisco'
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground',
                                )}
                            >
                                <Network className="size-3.5" />
                                {t('tabCiscoTopology')}
                            </button>
                        )}
                    </div>
                </DialogHeader>

                <div className="flex-1 space-y-5 overflow-y-auto p-6">
                    {activeTab === 'preview' && (
                        <>
                            <div className="grid gap-3 border border-border/70 bg-muted/25 p-3.5 sm:grid-cols-3">
                                <div className="space-y-0.5">
                                    <p className="font-mono text-[11px] text-muted-foreground uppercase">
                                        {t('focusTrack')}
                                    </p>
                                    <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                                        <Layers className="size-3.5 text-primary" />
                                        {project.category}
                                    </p>
                                </div>
                                <div className="space-y-0.5">
                                    <p className="font-mono text-[11px] text-muted-foreground uppercase">
                                        {t('deployment')}
                                    </p>
                                    <p className="text-sm font-semibold text-foreground">
                                        {hasLiveUrl
                                            ? t('productionLiveUrl')
                                            : t('sourceRepository')}
                                    </p>
                                </div>
                                <div className="space-y-0.5">
                                    <p className="font-mono text-[11px] text-muted-foreground uppercase">
                                        {t('primaryTech')}
                                    </p>
                                    <p className="truncate font-mono text-xs font-medium text-primary">
                                        {project.tech_stack
                                            .slice(0, 3)
                                            .join(' · ')}
                                    </p>
                                </div>
                            </div>

                            {hasLiveUrl && project.live_url ? (
                                <div className="overflow-hidden border border-border bg-muted/30">
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/60 px-4 py-2.5">
                                        <div className="flex items-center gap-2">
                                            <span className="size-2.5 bg-rose-400" />
                                            <span className="size-2.5 bg-amber-400" />
                                            <span className="size-2.5 bg-emerald-400" />
                                            <span className="ml-2 flex max-w-[260px] items-center gap-1.5 truncate border border-border/70 bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground sm:max-w-md">
                                                <Globe className="size-3 shrink-0 text-primary" />
                                                <span className="truncate">
                                                    {project.live_url}
                                                </span>
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant={
                                                    viewport === 'desktop'
                                                        ? 'secondary'
                                                        : 'ghost'
                                                }
                                                onClick={() =>
                                                    setViewport('desktop')
                                                }
                                                className="h-7 px-2.5 text-xs"
                                            >
                                                <Monitor className="mr-1 size-3.5" />
                                                {t('desktop')}
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant={
                                                    viewport === 'mobile'
                                                        ? 'secondary'
                                                        : 'ghost'
                                                }
                                                onClick={() =>
                                                    setViewport('mobile')
                                                }
                                                className="h-7 px-2.5 text-xs"
                                            >
                                                <Smartphone className="mr-1 size-3.5" />
                                                {t('mobile')}
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => {
                                                    setIframeLoading(true);
                                                    setReloadKey((k) => k + 1);
                                                }}
                                                className="h-7 px-2"
                                                aria-label="Reload live preview"
                                            >
                                                <RefreshCw className="size-3.5" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="relative flex justify-center bg-slate-950/5 p-3 dark:bg-slate-950/40">
                                        {iframeLoading && (
                                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-background/85 backdrop-blur-xs">
                                                <Spinner className="size-7 text-primary" />
                                                <p className="font-mono text-xs text-muted-foreground">
                                                    {t('loadingPreview')}
                                                </p>
                                                <Skeleton className="h-3 w-48" />
                                            </div>
                                        )}
                                        <iframe
                                            key={`${project.id}-${reloadKey}`}
                                            src={project.live_url}
                                            title={`Live preview of ${project.title}`}
                                            onLoad={() =>
                                                setIframeLoading(false)
                                            }
                                            className={cn(
                                                'h-[440px] border border-border bg-white transition-all duration-300',
                                                viewport === 'mobile'
                                                    ? 'w-[375px]'
                                                    : 'w-full',
                                            )}
                                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                                        />
                                    </div>
                                </div>
                            ) : project.image_url ? (
                                <div className="overflow-hidden border border-border">
                                    <img
                                        src={project.image_url}
                                        alt={title}
                                        className="max-h-[380px] w-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center gap-2 border border-dashed border-border bg-muted/30 px-6 py-10 text-center">
                                    <Globe className="size-8 text-muted-foreground/60" />
                                    <p className="text-sm font-medium text-foreground">
                                        {t('sourceRepository')}
                                    </p>
                                    <p className="max-w-md text-xs text-muted-foreground">
                                        This project does not have a public web
                                        deployment URL attached yet. Check the
                                        source repository on GitHub or open the
                                        Case Study / Topology tabs above.
                                    </p>
                                </div>
                            )}

                            <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
                                <div className="space-y-2">
                                    <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                        {t('problemArchitecture')}
                                    </h3>
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90">
                                        {description}
                                    </p>
                                </div>

                                <div className="space-y-3 border border-border/70 bg-muted/30 p-4">
                                    <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                        {t('techStack')}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech_stack.map((tech) => (
                                            <Badge
                                                key={tech}
                                                variant="outline"
                                                className="border-primary/30 bg-primary/5 font-mono text-xs text-primary"
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'case_study' && (
                        <div className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-3">
                                {project.case_study?.problem && (
                                    <div className="space-y-2 border border-border bg-muted/20 p-4">
                                        <h4 className="font-mono text-xs font-semibold text-primary uppercase">
                                            {t('caseStudyProblem')}
                                        </h4>
                                        <p className="text-sm leading-relaxed text-foreground/90">
                                            {project.case_study.problem}
                                        </p>
                                    </div>
                                )}
                                {project.case_study?.solution && (
                                    <div className="space-y-2 border border-border bg-muted/20 p-4">
                                        <h4 className="font-mono text-xs font-semibold text-primary uppercase">
                                            {t('caseStudySolution')}
                                        </h4>
                                        <p className="text-sm leading-relaxed text-foreground/90">
                                            {project.case_study.solution}
                                        </p>
                                    </div>
                                )}
                                {project.case_study?.outcome && (
                                    <div className="space-y-2 border border-emerald-500/30 bg-emerald-500/5 p-4">
                                        <h4 className="font-mono text-xs font-semibold text-emerald-600 uppercase dark:text-emerald-300">
                                            {t('caseStudyOutcome')}
                                        </h4>
                                        <p className="text-sm leading-relaxed text-foreground/90">
                                            {project.case_study.outcome}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {gallery.length > 0 && (
                                <div className="space-y-3">
                                    <h4 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                        {t('screenshotGallery')}
                                    </h4>
                                    {selectedGalleryImage && (
                                        <div className="border border-border bg-muted/20 p-2">
                                            <img
                                                src={selectedGalleryImage}
                                                alt="Selected project screenshot"
                                                className="max-h-96 w-full object-contain"
                                            />
                                        </div>
                                    )}
                                    <div className="grid gap-3 sm:grid-cols-3">
                                        {gallery.map((imgUrl, idx) => (
                                            <button
                                                key={`${imgUrl}-${idx}`}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedGalleryImage(
                                                        imgUrl,
                                                    )
                                                }
                                                className="overflow-hidden border border-border transition-colors hover:border-primary"
                                            >
                                                <img
                                                    src={imgUrl}
                                                    alt={`${title} gallery ${idx + 1}`}
                                                    className="aspect-video w-full object-cover"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'architecture' && (
                        <div className="space-y-5">
                            <div className="tech-grid-bg border border-border p-5">
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                    <span className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                                        <Server className="size-4" />
                                        System &amp; Deployment Pipeline
                                    </span>
                                    <span className="font-mono text-[11px] text-muted-foreground">
                                        Click any node to inspect tier details
                                    </span>
                                </div>

                                <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
                                    {architectureTiers.map((tier, idx) => {
                                        const isSelected =
                                            selectedTier?.id === tier.id;
                                        return (
                                            <Fragment key={tier.id}>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedTierId(
                                                            tier.id,
                                                        )
                                                    }
                                                    className={cn(
                                                        'flex flex-1 flex-col justify-between gap-2 border p-4 text-left transition-colors',
                                                        isSelected
                                                            ? 'border-primary bg-card'
                                                            : 'border-border bg-card/75 hover:border-primary/50',
                                                    )}
                                                >
                                                    <span className="font-mono text-[10px] tracking-wider text-primary uppercase">
                                                        {tier.tier}
                                                    </span>
                                                    <span className="text-sm font-bold text-foreground">
                                                        {tier.title}
                                                    </span>
                                                    <span className="font-mono text-[11px] text-muted-foreground">
                                                        {tier.subtitle}
                                                    </span>
                                                </button>
                                                {idx <
                                                    architectureTiers.length -
                                                        1 && (
                                                    <div className="flex items-center justify-center text-muted-foreground">
                                                        <ArrowRight className="size-4 rotate-90 lg:rotate-0" />
                                                    </div>
                                                )}
                                            </Fragment>
                                        );
                                    })}
                                </div>
                            </div>

                            {selectedTier && (
                                <div className="grid gap-4 border border-border bg-muted/20 p-5 md:grid-cols-[1.4fr_1fr]">
                                    <div className="space-y-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge
                                                variant="secondary"
                                                className="font-mono text-[10px]"
                                            >
                                                {selectedTier.tier}
                                            </Badge>
                                            <span className="inline-flex items-center gap-1 border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                                                <ShieldCheck className="size-3" />
                                                {selectedTier.protocol}
                                            </span>
                                        </div>
                                        <h4 className="text-base font-bold text-foreground">
                                            {selectedTier.title}
                                        </h4>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {selectedTier.details}
                                        </p>
                                    </div>
                                    <div className="space-y-2 border-t border-border/70 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                                        <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-muted-foreground uppercase">
                                            <Database className="size-3.5 text-primary" />
                                            Active Components
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {selectedTier.components.map(
                                                (comp) => (
                                                    <Badge
                                                        key={comp}
                                                        variant="outline"
                                                        className="font-mono text-xs"
                                                    >
                                                        {comp}
                                                    </Badge>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'cisco' && topology && (
                        <div className="space-y-6">
                            {/* Visual Multi-Floor Topology Banner */}
                            <div className="tech-grid-bg border border-border p-5">
                                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                                    <Router className="size-4" />
                                    OSPF Area 0 Multi-Router Mesh &amp; Floor
                                    Switches
                                </div>
                                <div className="grid gap-3 sm:grid-cols-3">
                                    {(topology.serial_links ?? []).map((s) => (
                                        <div
                                            key={s.link}
                                            className="border border-border bg-card p-3 font-mono text-xs"
                                        >
                                            <p className="font-semibold text-foreground">
                                                {s.link}
                                            </p>
                                            <p className="mt-1 text-primary">
                                                {s.subnet}
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                                                {s.endpoints}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* VLAN & Subnet Matrix */}
                            {topology.vlans && topology.vlans.length > 0 && (
                                <div className="space-y-2">
                                    <h4 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                        Department VLANs &amp; Subnet Allocation
                                    </h4>
                                    <div className="overflow-x-auto border border-border">
                                        <table className="w-full text-left font-mono text-xs">
                                            <thead className="border-b border-border bg-muted/50 text-muted-foreground">
                                                <tr>
                                                    <th className="px-3 py-2">
                                                        VLAN
                                                    </th>
                                                    <th className="px-3 py-2">
                                                        Department
                                                    </th>
                                                    <th className="px-3 py-2">
                                                        Floor
                                                    </th>
                                                    <th className="px-3 py-2">
                                                        Subnet
                                                    </th>
                                                    <th className="px-3 py-2">
                                                        Gateway
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {topology.vlans.map((vlan) => (
                                                    <tr
                                                        key={vlan.vlan_id}
                                                        className="border-b border-border/60 last:border-b-0"
                                                    >
                                                        <td className="px-3 py-2 font-semibold text-primary">
                                                            VLAN {vlan.vlan_id}
                                                        </td>
                                                        <td className="px-3 py-2 text-foreground">
                                                            {vlan.name}
                                                        </td>
                                                        <td className="px-3 py-2 text-muted-foreground">
                                                            {vlan.floor}
                                                        </td>
                                                        <td className="px-3 py-2 text-foreground">
                                                            {vlan.subnet}
                                                        </td>
                                                        <td className="px-3 py-2 text-emerald-600 dark:text-emerald-300">
                                                            {vlan.gateway}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Copyable Cisco IOS CLI Snippets */}
                            {topology.cli_snippets &&
                                topology.cli_snippets.length > 0 && (
                                    <div className="space-y-3">
                                        <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                            <FileCode2 className="size-3.5" />
                                            Cisco IOS CLI Configurations
                                        </h4>
                                        <div className="grid gap-4 lg:grid-cols-2">
                                            {topology.cli_snippets.map(
                                                (snippet) => (
                                                    <div
                                                        key={snippet.title}
                                                        className="border border-border bg-[#0b111a] text-slate-200"
                                                    >
                                                        <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                                                            <span className="font-mono text-[11px] font-medium text-sky-300">
                                                                {snippet.title}
                                                            </span>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={() =>
                                                                    void copy(
                                                                        snippet.commands,
                                                                    )
                                                                }
                                                                className="h-6 gap-1 px-2 font-mono text-[10px] text-slate-300 hover:bg-white/10 hover:text-white"
                                                            >
                                                                {copiedText ===
                                                                snippet.commands ? (
                                                                    <>
                                                                        <Check className="size-3 text-emerald-400" />
                                                                        {t(
                                                                            'copied',
                                                                        )}
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Copy className="size-3" />
                                                                        {t(
                                                                            'copy',
                                                                        )}
                                                                    </>
                                                                )}
                                                            </Button>
                                                        </div>
                                                        <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed">
                                                            {snippet.commands}
                                                        </pre>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                )}
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
