import { useEffect, useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import {
    Activity,
    ArrowUp,
    BarChart3,
    Briefcase,
    Check,
    Code2,
    Copy,
    Download,
    Eye,
    EyeOff,
    FileText,
    FolderPlus,
    Github,
    Inbox,
    Languages,
    Layers,
    Linkedin,
    Lock,
    LogOut,
    MapPin,
    Menu,
    Moon,
    Palette,
    Pencil,
    QrCode,
    RefreshCw,
    Search,
    Settings,
    Sparkles,
    Sun,
    X,
} from 'lucide-react';
import AnalyticsController from '@/actions/App/Http/Controllers/Portfolio/AnalyticsController';
import CertificateController from '@/actions/App/Http/Controllers/Portfolio/CertificateController';
import DeploymentStatusController from '@/actions/App/Http/Controllers/Portfolio/DeploymentStatusController';
import EducationController from '@/actions/App/Http/Controllers/Portfolio/EducationController';
import GithubSyncController from '@/actions/App/Http/Controllers/Portfolio/GithubSyncController';
import PortfolioSectionController from '@/actions/App/Http/Controllers/Portfolio/PortfolioSectionController';
import ProjectController from '@/actions/App/Http/Controllers/Portfolio/ProjectController';
import ReorderController from '@/actions/App/Http/Controllers/Portfolio/ReorderController';
import SkillController from '@/actions/App/Http/Controllers/Portfolio/SkillController';
import WorkExperienceController from '@/actions/App/Http/Controllers/Portfolio/WorkExperienceController';
import AppLogoIcon from '@/components/app-logo-icon';
import {
    CustomSectionModal,
    ProfileEditorModal,
    ProjectFormModal,
} from '@/components/portfolio/admin-editors';
import {
    CertificateFormModal,
    ConfirmDeleteModal,
    EducationFormModal,
    MessagesInboxModal,
    SectionMetaModal,
    SkillFormModal,
    WorkExperienceFormModal,
} from '@/components/portfolio/admin-modals';
import { AnalyticsModal } from '@/components/portfolio/analytics-modal';
import { CommandPalette } from '@/components/portfolio/command-palette';
import {
    RecruiterSnapshotModal,
    ShareQrVcardModal,
} from '@/components/portfolio/viewer-modals';
import {
    ContactSection,
    CustomSectionsList,
} from '@/components/portfolio/custom-contact-sections';
import {
    AboutSkeleton,
    CertificatesSkeleton,
    ContactSkeleton,
    CustomSectionSkeleton,
    HeroSkeleton,
    LoadingSpinnerPill,
    ProjectsSkeleton,
    SkillsSkeleton,
    TimelineSkeleton,
} from '@/components/portfolio/portfolio-skeletons';
import { ProjectPreviewModal } from '@/components/portfolio/project-preview-modal';
import { ProjectsSection } from '@/components/portfolio/projects-section';
import { ScrollRevealSection } from '@/components/portfolio/scroll-reveal-section';
import {
    AboutSection,
    BackgroundSection,
    SkillsSection,
    WorkExperienceSection,
} from '@/components/portfolio/skills-background-sections';
import { StaggerItem } from '@/components/portfolio/stagger';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAppearance } from '@/hooks/use-appearance';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLanguage } from '@/lib/i18n';
import { home, login, logout } from '@/routes';
import { edit as editAccountProfile } from '@/routes/profile';
const ACCENT_PALETTES = [
    { id: 'slate', label: 'Monochrome Slate', swatch: 'bg-zinc-400' },
    { id: 'azure', label: 'Azure Blue', swatch: 'bg-sky-500' },
    { id: 'cyan', label: 'Cyber Cyan', swatch: 'bg-cyan-400' },
    { id: 'teal', label: 'Ocean Teal', swatch: 'bg-teal-400' },
    { id: 'emerald', label: 'Mint Emerald', swatch: 'bg-emerald-500' },
    { id: 'lime', label: 'Terminal Lime', swatch: 'bg-lime-400' },
    { id: 'amber', label: 'Solar Amber', swatch: 'bg-amber-400' },
    { id: 'coral', label: 'Signal Orange', swatch: 'bg-orange-500' },
    { id: 'crimson', label: 'Carbon Red', swatch: 'bg-red-500' },
];
const SECTION_ORDER = [
    'about',
    'skills',
    'projects',
    'experience',
    'education',
    'custom-sections',
    'contact',
];
const VALID_ACCENTS = new Set(ACCENT_PALETTES.map((p) => p.id));
export default function Portfolio({
    auth,
    profile,
    canManage,
    projects,
    skills,
    experiences,
    educations,
    certificates,
    customSections,
    messages,
    analytics,
}) {
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const { lang, toggleLanguage, t, localized } = useLanguage();
    const [copiedText, copy] = useClipboard();
    const [accent, setAccent] = useState(() => {
        if (typeof window === 'undefined') {
            return 'slate';
        }
        const saved = localStorage.getItem('portfolio_accent');
        if (saved && VALID_ACCENTS.has(saved)) {
            return saved;
        }
        return 'slate';
    });
    const [editMode, setEditMode] = useState(true);
    const [previewingSkeletons, setPreviewingSkeletons] = useState(false);
    const [activeSection, setActiveSection] = useState('about');
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [forcedSections, setForcedSections] = useState(() => {
        if (typeof window === 'undefined') {
            return {};
        }
        const hashId = window.location.hash.replace(/^#/, '');
        const normalized =
            hashId === 'certificates' || hashId === 'background'
                ? 'education'
                : hashId;
        const targetIndex = SECTION_ORDER.indexOf(normalized);
        if (targetIndex < 0) {
            return {};
        }
        const initial = {};
        for (let i = 0; i <= targetIndex; i += 1) {
            initial[SECTION_ORDER[i]] = true;
        }
        return initial;
    });
    // Modals state
    const [previewProject, setPreviewProject] = useState(null);
    const [profileModalOpen, setProfileModalOpen] = useState(false);
    const [sectionMetaKey, setSectionMetaKey] = useState(null);
    const [projectModalOpen, setProjectModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [skillModalOpen, setSkillModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState(null);
    const [educationModalOpen, setEducationModalOpen] = useState(false);
    const [editingEducation, setEditingEducation] = useState(null);
    const [experienceModalOpen, setExperienceModalOpen] = useState(false);
    const [editingExperience, setEditingExperience] = useState(null);
    const [certificateModalOpen, setCertificateModalOpen] = useState(false);
    const [editingCertificate, setEditingCertificate] = useState(null);
    const [customSectionModalOpen, setCustomSectionModalOpen] = useState(false);
    const [editingCustomSection, setEditingCustomSection] = useState(null);
    const [inboxOpen, setInboxOpen] = useState(false);
    const [analyticsOpen, setAnalyticsOpen] = useState(false);
    const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
    const [snapshotOpen, setSnapshotOpen] = useState(false);
    const [qrOpen, setQrOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSkillFilter, setActiveSkillFilter] = useState(null);
    const [deepLinkChecked, setDeepLinkChecked] = useState(false);
    const [syncingGithub, setSyncingGithub] = useState(false);
    const [checkingStatus, setCheckingStatus] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.documentElement.dataset.accent = accent;
            localStorage.setItem('portfolio_accent', accent);
        }
    }, [accent]);
    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        const sectionIds = [
            'about',
            'skills',
            'projects',
            'experience',
            'education',
            'contact',
        ];
        const updateActiveSection = () => {
            setShowBackToTop(window.scrollY > 360);
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(
                maxScroll > 0
                    ? Math.min(
                          100,
                          Math.round((window.scrollY / maxScroll) * 100),
                      )
                    : 0,
            );
            const navHeight =
                document
                    .getElementById('top-nav-shell')
                    ?.getBoundingClientRect().height ?? 72;
            const probeY = navHeight + 48;
            let current = sectionIds[0];
            for (const id of sectionIds) {
                const el = document.getElementById(id);
                if (!el) {
                    continue;
                }
                const rect = el.getBoundingClientRect();
                if (rect.top <= probeY) {
                    current = id;
                }
            }
            setActiveSection(current);
        };
        updateActiveSection();
        window.addEventListener('scroll', updateActiveSection, {
            passive: true,
        });
        return () => window.removeEventListener('scroll', updateActiveSection);
    }, [projects, skills, experiences, educations, certificates]);
    const revealSectionsUpTo = (sectionId) => {
        const normalized =
            sectionId === 'certificates' || sectionId === 'background'
                ? 'education'
                : sectionId;
        const targetIndex = SECTION_ORDER.indexOf(normalized);
        if (targetIndex < 0) {
            return;
        }
        setForcedSections((prev) => {
            const next = { ...prev };
            let changed = false;
            for (let i = 0; i <= targetIndex; i += 1) {
                const id = SECTION_ORDER[i];
                if (!next[id]) {
                    next[id] = true;
                    changed = true;
                }
            }
            return changed ? next : prev;
        });
    };
    const scrollById = (sectionId) => {
        setMobileMenuOpen(false);
        revealSectionsUpTo(sectionId);
        const performScroll = () => {
            const target = document.getElementById(sectionId);
            if (!target) {
                return;
            }
            const navHeight =
                document
                    .getElementById('top-nav-shell')
                    ?.getBoundingClientRect().height ?? 64;
            const top =
                target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({
                top: Math.max(0, top),
                behavior: 'smooth',
            });
            setActiveSection(sectionId);
            window.history.replaceState(null, '', `#${sectionId}`);
        };
        if (typeof window !== 'undefined') {
            window.requestAnimationFrame(() => {
                window.requestAnimationFrame(performScroll);
            });
        } else {
            performScroll();
        }
    };
    const scrollToSection = (event, sectionId) => {
        event.preventDefault();
        scrollById(sectionId);
    };
    const getXsrfToken = () => {
        if (typeof document === 'undefined') {
            return '';
        }
        const match = document.cookie
            .split('; ')
            .find((row) => row.startsWith('XSRF-TOKEN='));
        return match ? decodeURIComponent(match.split('=')[1] ?? '') : '';
    };
    const trackEvent = (eventType, targetId, targetLabel) => {
        if (typeof window === 'undefined') {
            return;
        }
        void fetch(AnalyticsController.store.url(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'X-XSRF-TOKEN': getXsrfToken(),
            },
            body: JSON.stringify({
                event_type: eventType,
                target_id: targetId,
                target_label: targetLabel,
            }),
        });
    };
    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            deepLinkChecked ||
            !projects ||
            projects.length === 0
        ) {
            return;
        }
        const slugParam = new URLSearchParams(window.location.search).get(
            'project',
        );
        if (slugParam) {
            const matched = projects.find((p) => p.slug === slugParam);
            if (matched) {
                setPreviewProject(matched);
            }
        }
        setDeepLinkChecked(true);
    }, [projects, deepLinkChecked]);
    const handlePreviewProject = (project) => {
        setPreviewProject(project);
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.searchParams.set('project', project.slug);
            window.history.replaceState(null, '', url.toString());
        }
        trackEvent('project_preview', project.id, project.title);
    };
    const handleCloseProjectPreview = () => {
        setPreviewProject(null);
        if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            if (url.searchParams.has('project')) {
                url.searchParams.delete('project');
                window.history.replaceState(null, '', url.toString());
            }
        }
    };
    const handleSelectSkillFilter = (skillName) => {
        setActiveSkillFilter((prev) => (prev === skillName ? null : skillName));
        scrollById('projects');
    };
    const moveItem = (items, target, direction, model) => {
        if (!items) {
            return;
        }
        const index = items.findIndex((item) => item.id === target.id);
        const nextIndex = index + direction;
        if (index < 0 || nextIndex < 0 || nextIndex >= items.length) {
            return;
        }
        const reordered = [...items];
        const [moved] = reordered.splice(index, 1);
        reordered.splice(nextIndex, 0, moved);
        router.post(
            ReorderController.store.url(),
            {
                model,
                ids: reordered.map((item) => item.id),
            },
            { preserveScroll: true },
        );
    };
    const handleSyncGithub = () => {
        setSyncingGithub(true);
        router.post(
            GithubSyncController.store.url(),
            {},
            {
                preserveScroll: true,
                onFinish: () => setSyncingGithub(false),
            },
        );
    };
    const handleCheckStatus = () => {
        setCheckingStatus(true);
        router.post(
            DeploymentStatusController.store.url(),
            {},
            {
                preserveScroll: true,
                onFinish: () => setCheckingStatus(false),
            },
        );
    };
    const isEditing = canManage && editMode;
    const isDeferLoading =
        previewingSkeletons ||
        projects === undefined ||
        skills === undefined ||
        experiences === undefined ||
        educations === undefined ||
        certificates === undefined ||
        customSections === undefined;
    const unreadCount = useMemo(
        () => (messages ?? []).filter((m) => !m.is_read).length,
        [messages],
    );
    const toggleTheme = () => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    };
    const handleConfirmDelete = (finish) => {
        if (!deleteTarget) {
            finish();
            return;
        }
        const urlMap = {
            project: () => ProjectController.destroy.url(deleteTarget.item.id),
            skill: () => SkillController.destroy.url(deleteTarget.item.id),
            education: () =>
                EducationController.destroy.url(deleteTarget.item.id),
            experience: () =>
                WorkExperienceController.destroy.url(deleteTarget.item.id),
            certificate: () =>
                CertificateController.destroy.url(deleteTarget.item.id),
            section: () =>
                PortfolioSectionController.destroy.url(deleteTarget.item.id),
        };
        router.delete(urlMap[deleteTarget.type](), {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => finish(),
        });
    };
    const deleteLabel = deleteTarget
        ? 'title' in deleteTarget.item
            ? deleteTarget.item.title
            : 'degree' in deleteTarget.item
              ? deleteTarget.item.degree
              : 'role' in deleteTarget.item
                ? deleteTarget.item.role
                : deleteTarget.item.name
        : '';
    const isEmailCopied = Boolean(profile && copiedText === profile.email);
    return (
        <>
            <Head
                title={
                    profile
                        ? `${profile.full_name} — ${profile.headline}`
                        : 'Sodavin Portfolio'
                }
            />

            <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
                {/* Ambient Tech Grid & Non-Purple Glow */}
                <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                    <div className="tech-grid-bg absolute inset-0 opacity-65" />
                    <div
                        className="absolute -top-44 left-1/2 h-[460px] w-[780px] -translate-x-1/2 blur-[130px]"
                        style={{ background: 'var(--accent-glow)' }}
                    />
                    <div className="absolute right-0 bottom-0 h-[380px] w-[540px] bg-emerald-500/8 blur-[130px]" />
                </div>

                {/* Sticky Top Shell: Admin Studio + Main Navigation */}
                <div id="top-nav-shell" className="sticky top-0 z-50">
                    {canManage && (
                        <div className="border-b border-primary/25 bg-slate-950/95 px-4 py-2 text-slate-100 backdrop-blur-md">
                            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                    <span className="inline-flex items-center gap-1.5 border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                                        <span className="size-1.5 animate-pulse bg-emerald-400" />
                                        {t('adminStudio')} · {auth.user.name}
                                    </span>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => setEditMode((v) => !v)}
                                        className="h-7 gap-1.5 px-2.5 font-mono text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                    >
                                        {editMode ? (
                                            <>
                                                <Eye className="size-3.5 text-emerald-400" />
                                                {t('visitorPreview')}
                                            </>
                                        ) : (
                                            <>
                                                <EyeOff className="size-3.5 text-amber-300" />
                                                {t('resumeEditMode')}
                                            </>
                                        )}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() =>
                                            setPreviewingSkeletons((v) => !v)
                                        }
                                        className="hidden h-7 gap-1.5 px-2.5 font-mono text-xs text-slate-300 hover:bg-white/10 hover:text-white sm:inline-flex"
                                    >
                                        {previewingSkeletons
                                            ? t('exitSkeletons')
                                            : t('testSkeletons')}
                                    </Button>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => {
                                            setEditingCustomSection(null);
                                            setCustomSectionModalOpen(true);
                                        }}
                                        className="h-7 gap-1 px-2.5 text-xs"
                                    >
                                        <Layers className="size-3.5" />
                                        {t('addSectionShort')}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => {
                                            setEditingProject(null);
                                            setProjectModalOpen(true);
                                        }}
                                        className="h-7 gap-1 px-2.5 text-xs"
                                    >
                                        <FolderPlus className="size-3.5" />
                                        {t('addProjectShort')}
                                    </Button>
                                    {profile && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={() =>
                                                setProfileModalOpen(true)
                                            }
                                            className="h-7 gap-1 px-2.5 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                        >
                                            <Pencil className="size-3.5" />
                                            {t('editProfile')}
                                        </Button>
                                    )}
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        disabled={syncingGithub}
                                        onClick={handleSyncGithub}
                                        className="h-7 gap-1 px-2 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                    >
                                        <RefreshCw
                                            className={`size-3.5 ${syncingGithub ? 'animate-spin' : ''}`}
                                        />
                                        <span className="hidden lg:inline">
                                            {t('syncGithub')}
                                        </span>
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        disabled={checkingStatus}
                                        onClick={handleCheckStatus}
                                        className="h-7 gap-1 px-2 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                    >
                                        <Activity
                                            className={`size-3.5 ${checkingStatus ? 'animate-pulse text-emerald-400' : ''}`}
                                        />
                                        <span className="hidden lg:inline">
                                            {t('checkStatus')}
                                        </span>
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => setAnalyticsOpen(true)}
                                        className="h-7 gap-1 px-2 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                    >
                                        <BarChart3 className="size-3.5" />
                                        <span className="hidden lg:inline">
                                            {t('analyticsBtn')}
                                        </span>
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => setInboxOpen(true)}
                                        className="h-7 gap-1.5 px-2.5 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
                                    >
                                        <Inbox className="size-3.5" />
                                        {t('inbox')}
                                        {unreadCount > 0 && (
                                            <span className="py-0.2 bg-emerald-400 px-1.5 font-mono text-[10px] font-bold text-slate-950">
                                                {unreadCount}
                                            </span>
                                        )}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        asChild
                                        className="h-7 gap-1 px-2 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
                                    >
                                        <Link href={editAccountProfile()}>
                                            <Settings className="size-3.5" />
                                            <span className="hidden sm:inline">
                                                {t('account')}
                                            </span>
                                        </Link>
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        asChild
                                        className="h-7 gap-1 px-2 text-xs text-rose-300 hover:bg-rose-500/20 hover:text-rose-200"
                                    >
                                        <Link
                                            href={logout()}
                                            method="post"
                                            as="button"
                                        >
                                            <LogOut className="size-3.5" />
                                            <span className="hidden sm:inline">
                                                {t('logOut')}
                                            </span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Main Navigation */}
                    <header className="relative border-b border-border/60 bg-background/90 backdrop-blur-md">
                        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:gap-3 xl:py-3.5">
                            <Link
                                href={home()}
                                className="group flex shrink-0 items-center gap-2 font-mono text-xs font-bold tracking-tight whitespace-nowrap text-foreground sm:text-sm xl:text-[15px]"
                            >
                                <AppLogoIcon className="size-8 shrink-0 xl:size-9" />
                                <span>
                                    &lt;{profile?.handle || 'Sodavin'} /&gt;
                                </span>
                            </Link>

                            <nav className="hidden min-w-0 items-center gap-3.5 text-xs font-medium whitespace-nowrap text-muted-foreground lg:flex xl:gap-5 xl:text-sm">
                                {[
                                    { id: 'about', label: t('navAbout') },
                                    { id: 'skills', label: t('navSkills') },
                                    { id: 'projects', label: t('navProjects') },
                                    {
                                        id: 'experience',
                                        label: t('navBackground'),
                                    },
                                    { id: 'contact', label: t('navContact') },
                                ].map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        onClick={(e) =>
                                            scrollToSection(e, item.id)
                                        }
                                        className={`shrink-0 border-b-2 py-1 whitespace-nowrap transition-colors hover:text-foreground ${
                                            activeSection === item.id ||
                                            (item.id === 'experience' &&
                                                activeSection === 'education')
                                                ? 'border-primary text-foreground'
                                                : 'border-transparent'
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </nav>

                            <div className="flex shrink-0 flex-nowrap items-center gap-1 sm:gap-1.5">
                                {isDeferLoading && (
                                    <div className="hidden 2xl:block">
                                        <LoadingSpinnerPill
                                            label={t('loading')}
                                        />
                                    </div>
                                )}

                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setCommandPaletteOpen(true)}
                                    aria-label="Open command palette"
                                    className="hidden h-8 shrink-0 gap-1.5 px-2 font-mono text-[11px] whitespace-nowrap text-muted-foreground sm:inline-flex xl:h-9 xl:px-2.5 xl:text-[12.5px]"
                                >
                                    <Search className="size-3.5 text-primary" />
                                    <kbd className="hidden border border-border bg-muted px-1 py-0.5 text-[10px] xl:inline">
                                        Ctrl+K
                                    </kbd>
                                </Button>

                                {/* Khmer / English Language Switcher */}
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={toggleLanguage}
                                    aria-label="Switch language between English and Khmer"
                                    className="h-8 shrink-0 gap-1 px-2 font-mono text-[11px] whitespace-nowrap xl:h-9 xl:px-2.5 xl:text-[12.5px]"
                                >
                                    <Languages className="size-3.5 text-primary" />
                                    <span>{lang === 'en' ? 'ខ្មែរ' : 'EN'}</span>
                                </Button>

                                {/* Interactive Color Palette Switcher (No Purple) */}
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="ghost"
                                            aria-label="Choose color theme palette"
                                            className="size-8 shrink-0 xl:size-9"
                                        >
                                            <Palette className="size-4 text-primary" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="end"
                                        className="w-52"
                                    >
                                        {ACCENT_PALETTES.map((palette) => (
                                            <DropdownMenuItem
                                                key={palette.id}
                                                onClick={() =>
                                                    setAccent(palette.id)
                                                }
                                                className="flex items-center justify-between gap-2 text-xs"
                                            >
                                                <span className="flex items-center gap-2.5">
                                                    <span
                                                        className={`size-3.5 border border-white/20 ${palette.swatch}`}
                                                    />
                                                    {palette.label}
                                                </span>
                                                {accent === palette.id && (
                                                    <Check className="size-3.5 text-primary" />
                                                )}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>

                                <Button
                                    type="button"
                                    size="icon"
                                    variant="ghost"
                                    onClick={toggleTheme}
                                    aria-label="Toggle color theme"
                                    className="size-8 shrink-0 xl:size-9"
                                >
                                    {resolvedAppearance === 'dark' ? (
                                        <Sun className="size-4 text-amber-300" />
                                    ) : (
                                        <Moon className="size-4" />
                                    )}
                                </Button>

                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setSnapshotOpen(true)}
                                    title={t('recruiterSnapshot')}
                                    aria-label={t('recruiterSnapshot')}
                                    className="hidden h-8 shrink-0 gap-1.5 px-2 font-mono text-[11px] whitespace-nowrap lg:inline-flex xl:h-9 xl:px-2.5 xl:text-[12.5px]"
                                >
                                    <Briefcase className="size-3.5 text-primary" />
                                    <span className="hidden xl:inline">
                                        {t('snapshotShort')}
                                    </span>
                                </Button>

                                <Button
                                    type="button"
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => setQrOpen(true)}
                                    aria-label={t('shareQrBtn')}
                                    className="hidden size-8 shrink-0 sm:inline-flex xl:size-9"
                                >
                                    <QrCode className="size-4 text-primary" />
                                </Button>

                                {profile?.cv_url && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        asChild
                                        className="hidden h-8 shrink-0 gap-1 px-2 font-mono text-[11px] whitespace-nowrap sm:inline-flex xl:h-9 xl:px-2.5 xl:text-[12.5px]"
                                    >
                                        <a
                                            href={profile.cv_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() =>
                                                trackEvent(
                                                    'cv_download',
                                                    undefined,
                                                    'Header CV PDF',
                                                )
                                            }
                                        >
                                            <Download className="size-3.5" />
                                            {t('cvBtn')}
                                        </a>
                                    </Button>
                                )}

                                {!canManage && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        asChild
                                        className="hidden h-8 shrink-0 gap-1 px-2 font-mono text-[11px] whitespace-nowrap text-muted-foreground hover:text-foreground lg:inline-flex xl:h-9 xl:px-2.5 xl:text-[12.5px]"
                                    >
                                        <Link href={login()}>
                                            <Lock className="size-3.5" />
                                            {t('adminBtn')}
                                        </Link>
                                    </Button>
                                )}

                                <Button
                                    type="button"
                                    size="icon"
                                    variant="outline"
                                    onClick={() => setMobileMenuOpen((v) => !v)}
                                    aria-label={t('openMenu')}
                                    aria-expanded={mobileMenuOpen}
                                    className="size-8 shrink-0 lg:hidden"
                                >
                                    {mobileMenuOpen ? (
                                        <X className="size-4" />
                                    ) : (
                                        <Menu className="size-4" />
                                    )}
                                </Button>
                            </div>
                        </div>

                        {mobileMenuOpen && (
                            <div
                                onClick={() => setMobileMenuOpen(false)}
                                className="fixed inset-x-0 top-full bottom-0 z-40 h-screen bg-black/25 lg:hidden"
                                aria-hidden="true"
                            />
                        )}

                        <nav
                            aria-label="Mobile Navigation"
                            aria-hidden={!mobileMenuOpen}
                            className={`absolute top-full right-0 left-0 z-50 border-b border-border bg-card/98 px-4 backdrop-blur-md transition-all duration-200 ease-out lg:hidden ${
                                mobileMenuOpen
                                    ? 'pointer-events-auto visible translate-y-0 py-4 opacity-100'
                                    : 'pointer-events-none invisible max-h-0 -translate-y-2 overflow-hidden border-b-0 py-0 opacity-0'
                            }`}
                        >
                            <div className="mx-auto flex max-w-7xl flex-col gap-1">
                                {[
                                    { id: 'about', label: t('navAbout') },
                                    { id: 'skills', label: t('navSkills') },
                                    {
                                        id: 'projects',
                                        label: t('navProjects'),
                                    },
                                    {
                                        id: 'experience',
                                        label: t('navExperience'),
                                    },
                                    {
                                        id: 'education',
                                        label: t('navBackground'),
                                    },
                                    {
                                        id: 'contact',
                                        label: t('navContact'),
                                    },
                                ].map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        tabIndex={mobileMenuOpen ? 0 : -1}
                                        onClick={(e) =>
                                            scrollToSection(e, item.id)
                                        }
                                        className={`border-l-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                                            activeSection === item.id
                                                ? 'border-primary bg-muted/60 text-foreground'
                                                : 'border-transparent text-muted-foreground hover:bg-muted/30 hover:text-foreground'
                                        }`}
                                    >
                                        {item.label}
                                    </a>
                                ))}
                                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-3">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        tabIndex={mobileMenuOpen ? 0 : -1}
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            setCommandPaletteOpen(true);
                                        }}
                                        className="gap-1.5 font-mono text-xs"
                                    >
                                        <Search className="size-3.5 text-primary" />
                                        {t('commandPaletteHint')}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        tabIndex={mobileMenuOpen ? 0 : -1}
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            setSnapshotOpen(true);
                                        }}
                                        className="gap-1.5 font-mono text-xs"
                                    >
                                        <Briefcase className="size-3.5 text-primary" />
                                        {t('snapshotShort')}
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        tabIndex={mobileMenuOpen ? 0 : -1}
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            setQrOpen(true);
                                        }}
                                        className="gap-1.5 font-mono text-xs"
                                    >
                                        <QrCode className="size-3.5 text-primary" />
                                        {t('shareQrBtn')}
                                    </Button>
                                    {profile?.cv_url && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                            className="gap-1.5 font-mono text-xs"
                                        >
                                            <a
                                                href={profile.cv_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                tabIndex={
                                                    mobileMenuOpen ? 0 : -1
                                                }
                                                onClick={() => {
                                                    setMobileMenuOpen(false);
                                                    trackEvent(
                                                        'cv_download',
                                                        undefined,
                                                        'Mobile Menu CV PDF',
                                                    );
                                                }}
                                            >
                                                <Download className="size-3.5" />
                                                {t('cvBtn')}
                                            </a>
                                        </Button>
                                    )}
                                    {!canManage && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            asChild
                                            className="col-span-2 gap-1.5 font-mono text-xs"
                                        >
                                            <Link
                                                href={login()}
                                                tabIndex={
                                                    mobileMenuOpen ? 0 : -1
                                                }
                                            >
                                                <Lock className="size-3.5" />
                                                {t('adminBtn')}
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </nav>
                    </header>

                    {/* 2px Reading Scroll Progress Bar */}
                    <div className="h-[2px] w-full bg-border/40">
                        <div
                            className="h-full bg-primary transition-[width] duration-150 ease-out"
                            style={{ width: `${scrollProgress}%` }}
                        />
                    </div>
                </div>

                <main>
                    {/* Hero Section */}
                    {!profile || previewingSkeletons ? (
                        <HeroSkeleton />
                    ) : (
                        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20">
                            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                                <div className="space-y-6">
                                    <StaggerItem index={0}>
                                        <div className="flex flex-wrap items-center gap-2">
                                            {profile.availability_badge && (
                                                <span className="inline-flex items-center gap-2 border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                                                    <span className="size-2 animate-pulse bg-emerald-500" />
                                                    {localized(
                                                        profile,
                                                        'availability_badge',
                                                        profile.availability_badge,
                                                    )}
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    void copy(profile.email)
                                                }
                                                className="inline-flex items-center gap-1.5 border border-border bg-card/80 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                                            >
                                                {isEmailCopied ? (
                                                    <>
                                                        <Check className="size-3 text-emerald-500" />
                                                        {t('emailCopied')}
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="size-3" />
                                                        {profile.email}
                                                    </>
                                                )}
                                            </button>
                                            {isEditing && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        setProfileModalOpen(
                                                            true,
                                                        )
                                                    }
                                                    className="h-7 gap-1.5 border-dashed border-primary/40 font-mono text-xs text-primary"
                                                >
                                                    <Pencil className="size-3" />
                                                    {t('editHeroPhoto')}
                                                </Button>
                                            )}
                                        </div>
                                    </StaggerItem>

                                    <StaggerItem
                                        index={1}
                                        className="space-y-3"
                                    >
                                        <p className="font-mono text-sm font-medium text-primary">
                                            {t('heroRoleTag')}
                                        </p>
                                        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                                            {profile.full_name}
                                        </h1>
                                        <p className="text-xl font-semibold text-muted-foreground sm:text-2xl">
                                            {localized(
                                                profile,
                                                'headline',
                                                profile.headline,
                                            )}
                                        </p>
                                    </StaggerItem>

                                    <StaggerItem index={2}>
                                        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                                            {localized(
                                                profile,
                                                'bio',
                                                profile.bio,
                                            )}
                                        </p>
                                    </StaggerItem>

                                    <StaggerItem index={3}>
                                        <div className="flex flex-wrap items-center gap-3 pt-1">
                                            <Button
                                                asChild
                                                size="lg"
                                                className="gap-2"
                                            >
                                                <a
                                                    href="#projects"
                                                    onClick={(e) =>
                                                        scrollToSection(
                                                            e,
                                                            'projects',
                                                        )
                                                    }
                                                >
                                                    <Code2 className="size-4" />
                                                    {t('exploreProjects')}
                                                </a>
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="lg"
                                                asChild
                                            >
                                                <a
                                                    href="#contact"
                                                    onClick={(e) =>
                                                        scrollToSection(
                                                            e,
                                                            'contact',
                                                        )
                                                    }
                                                >
                                                    {t('contactMe')}
                                                </a>
                                            </Button>
                                            {profile.cv_url && (
                                                <Button
                                                    variant="secondary"
                                                    size="lg"
                                                    asChild
                                                    className="gap-2"
                                                >
                                                    <a
                                                        href={profile.cv_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={() =>
                                                            trackEvent(
                                                                'cv_download',
                                                                undefined,
                                                                'Hero CV PDF',
                                                            )
                                                        }
                                                    >
                                                        <FileText className="size-4" />
                                                        {t('resumeBtn')}
                                                    </a>
                                                </Button>
                                            )}
                                        </div>
                                    </StaggerItem>

                                    <StaggerItem index={4}>
                                        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-muted-foreground">
                                            {profile.location && (
                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin className="size-3.5 text-primary" />
                                                    {t('locationCity')}
                                                </span>
                                            )}
                                            {profile.github_url && (
                                                <a
                                                    href={profile.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                                                >
                                                    <Github className="size-3.5" />
                                                    github.com/{profile.handle}
                                                </a>
                                            )}
                                            {profile.linkedin_url && (
                                                <a
                                                    href={profile.linkedin_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                                                >
                                                    <Linkedin className="size-3.5" />
                                                    LinkedIn
                                                </a>
                                            )}
                                        </div>
                                    </StaggerItem>
                                </div>

                                {/* Hero Profile / Terminal Card */}
                                <StaggerItem index={2}>
                                    <div className="relative overflow-hidden border border-border/80 bg-card">
                                        <div className="flex items-center justify-between border-b border-border/70 bg-muted/50 px-4 py-3">
                                            <div className="flex items-center gap-1.5">
                                                <span className="size-2.5 bg-rose-400" />
                                                <span className="size-2.5 bg-amber-400" />
                                                <span className="size-2.5 bg-emerald-400" />
                                            </div>
                                            <span className="font-mono text-[11px] text-muted-foreground">
                                                sodavin.config.ts
                                            </span>
                                            <Sparkles className="size-3.5 text-primary" />
                                        </div>

                                        <div className="space-y-5 p-6">
                                            <div className="flex items-center gap-4">
                                                <div className="relative size-24 shrink-0 overflow-hidden border-2 border-primary/40 bg-muted">
                                                    {profile.avatar_url ? (
                                                        <img
                                                            src={
                                                                profile.avatar_url
                                                            }
                                                            alt={
                                                                profile.full_name
                                                            }
                                                            className="h-full w-full object-cover object-top"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center font-mono text-2xl font-bold text-primary">
                                                            {profile.handle.slice(
                                                                0,
                                                                2,
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="min-w-0 space-y-1">
                                                    <Badge
                                                        variant="secondary"
                                                        className="font-mono text-[11px]"
                                                    >
                                                        {t('csUndergraduate')}
                                                    </Badge>
                                                    <h2 className="truncate text-lg font-bold text-foreground">
                                                        {profile.full_name}
                                                    </h2>
                                                    <p className="truncate font-mono text-xs text-muted-foreground">
                                                        {profile.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="border border-border/80 bg-[#0b111a] p-4 font-mono text-xs leading-relaxed text-slate-200">
                                                <div>
                                                    <span className="text-sky-400">
                                                        const
                                                    </span>{' '}
                                                    <span className="text-emerald-300">
                                                        developer
                                                    </span>{' '}
                                                    = {'{'}
                                                </div>
                                                <div className="pl-4">
                                                    <span className="text-slate-400">
                                                        focus:
                                                    </span>{' '}
                                                    <span className="text-emerald-300">
                                                        &quot;Full-Stack
                                                        Web&quot;
                                                    </span>
                                                    ,
                                                </div>
                                                <div className="pl-4">
                                                    <span className="text-slate-400">
                                                        stack:
                                                    </span>{' '}
                                                    [
                                                    <span className="text-amber-300">
                                                        &quot;React&quot;
                                                    </span>
                                                    ,{' '}
                                                    <span className="text-amber-300">
                                                        &quot;Django&quot;
                                                    </span>
                                                    ,{' '}
                                                    <span className="text-amber-300">
                                                        &quot;Laravel&quot;
                                                    </span>
                                                    ],
                                                </div>
                                                <div className="pl-4">
                                                    <span className="text-slate-400">
                                                        network:
                                                    </span>{' '}
                                                    <span className="text-emerald-300">
                                                        &quot;Cisco · VLAN ·
                                                        OSPF&quot;
                                                    </span>
                                                    ,
                                                </div>
                                                <div className="pl-4">
                                                    <span className="text-slate-400">
                                                        deploy:
                                                    </span>{' '}
                                                    [
                                                    <span className="text-sky-300">
                                                        &quot;Vercel&quot;
                                                    </span>
                                                    ,{' '}
                                                    <span className="text-sky-300">
                                                        &quot;aaPanel&quot;
                                                    </span>
                                                    ,{' '}
                                                    <span className="text-sky-300">
                                                        &quot;Neon DB&quot;
                                                    </span>
                                                    ],
                                                </div>
                                                <div>{'}'};</div>
                                            </div>
                                        </div>
                                    </div>
                                </StaggerItem>
                            </div>
                        </section>
                    )}

                    {/* About Section */}
                    <ScrollRevealSection
                        sectionId="about"
                        ready={Boolean(profile) && !previewingSkeletons}
                        forced={Boolean(forcedSections.about)}
                        skeleton={<AboutSkeleton />}
                    >
                        {profile && (
                            <AboutSection
                                profile={profile}
                                meta={profile.section_meta?.about}
                                canEdit={isEditing}
                                onEditProfile={() => setProfileModalOpen(true)}
                                onEditSectionMeta={() =>
                                    setSectionMetaKey('about')
                                }
                            />
                        )}
                    </ScrollRevealSection>

                    {/* Skills Section */}
                    <ScrollRevealSection
                        sectionId="skills"
                        ready={skills !== undefined && !previewingSkeletons}
                        forced={Boolean(forcedSections.skills)}
                        skeleton={<SkillsSkeleton />}
                    >
                        {skills !== undefined && (
                            <SkillsSection
                                skills={skills}
                                meta={profile?.section_meta?.skills}
                                canEdit={isEditing}
                                onEditSectionMeta={() =>
                                    setSectionMetaKey('skills')
                                }
                                onAdd={() => {
                                    setEditingSkill(null);
                                    setSkillModalOpen(true);
                                }}
                                onEdit={(skill) => {
                                    setEditingSkill(skill);
                                    setSkillModalOpen(true);
                                }}
                                onDelete={(skill) =>
                                    setDeleteTarget({
                                        type: 'skill',
                                        item: skill,
                                    })
                                }
                                onMove={(skill, direction) =>
                                    moveItem(skills, skill, direction, 'skills')
                                }
                                activeSkillFilter={activeSkillFilter}
                                onSelectSkill={handleSelectSkillFilter}
                            />
                        )}
                    </ScrollRevealSection>

                    {/* Projects Section */}
                    <ScrollRevealSection
                        sectionId="projects"
                        ready={projects !== undefined && !previewingSkeletons}
                        forced={Boolean(forcedSections.projects)}
                        skeleton={<ProjectsSkeleton />}
                    >
                        {projects !== undefined && (
                            <ProjectsSection
                                projects={projects}
                                meta={profile?.section_meta?.projects}
                                canEdit={isEditing}
                                onEditSectionMeta={() =>
                                    setSectionMetaKey('projects')
                                }
                                onPreview={handlePreviewProject}
                                onAdd={() => {
                                    setEditingProject(null);
                                    setProjectModalOpen(true);
                                }}
                                onEdit={(project) => {
                                    setEditingProject(project);
                                    setProjectModalOpen(true);
                                }}
                                onDelete={(project) =>
                                    setDeleteTarget({
                                        type: 'project',
                                        item: project,
                                    })
                                }
                                onMove={(project, direction) =>
                                    moveItem(
                                        projects,
                                        project,
                                        direction,
                                        'projects',
                                    )
                                }
                                activeSkillFilter={activeSkillFilter}
                                onClearSkillFilter={() =>
                                    setActiveSkillFilter(null)
                                }
                            />
                        )}
                    </ScrollRevealSection>

                    {/* Work Experience Section */}
                    <ScrollRevealSection
                        sectionId="experience"
                        ready={
                            experiences !== undefined && !previewingSkeletons
                        }
                        forced={Boolean(forcedSections.experience)}
                        skeleton={<TimelineSkeleton />}
                    >
                        {experiences !== undefined && (
                            <WorkExperienceSection
                                experiences={experiences}
                                meta={profile?.section_meta?.experience}
                                canEdit={isEditing}
                                onEditMeta={() =>
                                    setSectionMetaKey('experience')
                                }
                                onAdd={() => {
                                    setEditingExperience(null);
                                    setExperienceModalOpen(true);
                                }}
                                onEdit={(exp) => {
                                    setEditingExperience(exp);
                                    setExperienceModalOpen(true);
                                }}
                                onDelete={(exp) =>
                                    setDeleteTarget({
                                        type: 'experience',
                                        item: exp,
                                    })
                                }
                                onMove={(exp, direction) =>
                                    moveItem(
                                        experiences,
                                        exp,
                                        direction,
                                        'experiences',
                                    )
                                }
                            />
                        )}
                    </ScrollRevealSection>

                    {/* Education & Certificates Sections */}
                    <ScrollRevealSection
                        sectionId="education"
                        ready={
                            educations !== undefined &&
                            certificates !== undefined &&
                            !previewingSkeletons
                        }
                        forced={Boolean(forcedSections.education)}
                        skeleton={
                            <>
                                <TimelineSkeleton />
                                <CertificatesSkeleton />
                            </>
                        }
                    >
                        {educations !== undefined &&
                            certificates !== undefined && (
                                <BackgroundSection
                                    educations={educations}
                                    certificates={certificates}
                                    educationMeta={
                                        profile?.section_meta?.education
                                    }
                                    certificateMeta={
                                        profile?.section_meta?.certificates
                                    }
                                    canEdit={isEditing}
                                    onEditEducationMeta={() =>
                                        setSectionMetaKey('education')
                                    }
                                    onEditCertificateMeta={() =>
                                        setSectionMetaKey('certificates')
                                    }
                                    onAddEducation={() => {
                                        setEditingEducation(null);
                                        setEducationModalOpen(true);
                                    }}
                                    onEditEducation={(edu) => {
                                        setEditingEducation(edu);
                                        setEducationModalOpen(true);
                                    }}
                                    onDeleteEducation={(edu) =>
                                        setDeleteTarget({
                                            type: 'education',
                                            item: edu,
                                        })
                                    }
                                    onMoveEducation={(edu, direction) =>
                                        moveItem(
                                            educations,
                                            edu,
                                            direction,
                                            'educations',
                                        )
                                    }
                                    onAddCertificate={() => {
                                        setEditingCertificate(null);
                                        setCertificateModalOpen(true);
                                    }}
                                    onEditCertificate={(cert) => {
                                        setEditingCertificate(cert);
                                        setCertificateModalOpen(true);
                                    }}
                                    onDeleteCertificate={(cert) =>
                                        setDeleteTarget({
                                            type: 'certificate',
                                            item: cert,
                                        })
                                    }
                                    onMoveCertificate={(cert, direction) =>
                                        moveItem(
                                            certificates,
                                            cert,
                                            direction,
                                            'certificates',
                                        )
                                    }
                                />
                            )}
                    </ScrollRevealSection>

                    {/* Dynamic Custom Sections */}
                    {(customSections === undefined ||
                        customSections.length > 0 ||
                        isEditing ||
                        previewingSkeletons) && (
                        <ScrollRevealSection
                            sectionId="custom-sections"
                            ready={
                                customSections !== undefined &&
                                !previewingSkeletons
                            }
                            forced={Boolean(forcedSections['custom-sections'])}
                            skeleton={<CustomSectionSkeleton />}
                        >
                            {customSections !== undefined && (
                                <CustomSectionsList
                                    sections={customSections}
                                    canEdit={isEditing}
                                    onAddSection={() => {
                                        setEditingCustomSection(null);
                                        setCustomSectionModalOpen(true);
                                    }}
                                    onEditSection={(section) => {
                                        setEditingCustomSection(section);
                                        setCustomSectionModalOpen(true);
                                    }}
                                    onDeleteSection={(section) =>
                                        setDeleteTarget({
                                            type: 'section',
                                            item: section,
                                        })
                                    }
                                    onMoveSection={(section, direction) =>
                                        moveItem(
                                            customSections,
                                            section,
                                            direction,
                                            'sections',
                                        )
                                    }
                                />
                            )}
                        </ScrollRevealSection>
                    )}

                    {/* Contact Section */}
                    <ScrollRevealSection
                        sectionId="contact"
                        ready={Boolean(profile) && !previewingSkeletons}
                        forced={Boolean(forcedSections.contact)}
                        skeleton={<ContactSkeleton />}
                    >
                        {profile && (
                            <ContactSection
                                profile={profile}
                                meta={profile.section_meta?.contact}
                                canEdit={isEditing}
                                onEditSectionMeta={() =>
                                    setSectionMetaKey('contact')
                                }
                                onEditProfile={() => setProfileModalOpen(true)}
                                onOpenQr={() => setQrOpen(true)}
                            />
                        )}
                    </ScrollRevealSection>
                </main>

                {/* Footer */}
                <footer className="border-t border-border/70 bg-muted/20 py-8">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
                        <div className="flex items-center gap-2.5 font-mono">
                            <AppLogoIcon className="size-6" />
                            <span>
                                © {new Date().getFullYear()}{' '}
                                {profile?.full_name || 'Preap Sodavin'} ·{' '}
                                {t('footerBuiltWith')}
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            {!canManage && (
                                <Link
                                    href={login()}
                                    className="font-mono transition-colors hover:text-foreground"
                                >
                                    {t('adminSignIn')}
                                </Link>
                            )}
                        </div>
                    </div>
                </footer>

                <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                    aria-label={t('backToTop')}
                    aria-hidden={!showBackToTop}
                    tabIndex={showBackToTop ? 0 : -1}
                    className={`fixed right-6 bottom-6 z-40 size-10 border-primary/40 bg-card/95 backdrop-blur-md transition-all duration-300 ease-out hover:bg-primary hover:text-primary-foreground ${
                        showBackToTop
                            ? 'pointer-events-auto translate-y-0 opacity-100'
                            : 'pointer-events-none translate-y-4 opacity-0'
                    }`}
                >
                    <ArrowUp className="size-4" />
                </Button>
            </div>

            {/* Command Palette (Ctrl+K) */}
            <CommandPalette
                open={commandPaletteOpen}
                onOpenChange={setCommandPaletteOpen}
                profile={profile}
                projects={projects ?? []}
                canManage={canManage}
                onNavigateSection={scrollById}
                onPreviewProject={handlePreviewProject}
                onAddSection={() => {
                    setEditingCustomSection(null);
                    setCustomSectionModalOpen(true);
                }}
                onAddProject={() => {
                    setEditingProject(null);
                    setProjectModalOpen(true);
                }}
                onSyncGithub={handleSyncGithub}
                onOpenAnalytics={() => setAnalyticsOpen(true)}
                onOpenSnapshot={() => setSnapshotOpen(true)}
                onOpenQr={() => setQrOpen(true)}
            />

            {/* Recruiter Snapshot & QR Share Modals */}
            <RecruiterSnapshotModal
                open={snapshotOpen}
                profile={profile}
                projects={projects ?? []}
                skills={skills ?? []}
                experiences={experiences ?? []}
                educations={educations ?? []}
                certificates={certificates ?? []}
                onClose={() => setSnapshotOpen(false)}
                onOpenQr={() => setQrOpen(true)}
                onTrackCvDownload={(label) =>
                    trackEvent('cv_download', undefined, label)
                }
            />
            <ShareQrVcardModal
                open={qrOpen}
                profile={profile}
                shareUrl={
                    typeof window !== 'undefined' ? window.location.href : ''
                }
                onClose={() => setQrOpen(false)}
            />

            {/* Interactive Project Live Preview Modal */}
            <ProjectPreviewModal
                project={previewProject}
                onClose={handleCloseProjectPreview}
            />

            {/* Admin Inline CRUD Modals */}
            {canManage && profile && (
                <>
                    <AnalyticsModal
                        open={analyticsOpen}
                        analytics={analytics}
                        onClose={() => setAnalyticsOpen(false)}
                    />
                    <ProfileEditorModal
                        open={profileModalOpen}
                        profile={profile}
                        onClose={() => setProfileModalOpen(false)}
                    />
                    <SectionMetaModal
                        sectionKey={sectionMetaKey}
                        profile={profile}
                        onClose={() => setSectionMetaKey(null)}
                    />
                    <ProjectFormModal
                        open={projectModalOpen}
                        project={editingProject}
                        onClose={() => setProjectModalOpen(false)}
                    />
                    <SkillFormModal
                        open={skillModalOpen}
                        skill={editingSkill}
                        onClose={() => setSkillModalOpen(false)}
                    />
                    <EducationFormModal
                        open={educationModalOpen}
                        education={editingEducation}
                        onClose={() => setEducationModalOpen(false)}
                    />
                    <WorkExperienceFormModal
                        open={experienceModalOpen}
                        experience={editingExperience}
                        onClose={() => setExperienceModalOpen(false)}
                    />
                    <CertificateFormModal
                        open={certificateModalOpen}
                        certificate={editingCertificate}
                        onClose={() => setCertificateModalOpen(false)}
                    />
                    <CustomSectionModal
                        open={customSectionModalOpen}
                        section={editingCustomSection}
                        onClose={() => setCustomSectionModalOpen(false)}
                    />
                    <MessagesInboxModal
                        open={inboxOpen}
                        messages={messages ?? []}
                        onClose={() => setInboxOpen(false)}
                    />
                    <ConfirmDeleteModal
                        open={Boolean(deleteTarget)}
                        title={`Delete "${deleteLabel}"?`}
                        description="This action permanently removes this item from your portfolio."
                        onClose={() => setDeleteTarget(null)}
                        onConfirm={handleConfirmDelete}
                    />
                </>
            )}
        </>
    );
}
