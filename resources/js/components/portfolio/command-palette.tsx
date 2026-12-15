import { useEffect, useMemo, useState } from 'react';
import {
    BarChart3,
    Briefcase,
    Command,
    Copy,
    Eye,
    FileText,
    FolderPlus,
    Github,
    Languages,
    Layers,
    Moon,
    QrCode,
    Search,
    Sun,
    Terminal,
} from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useAppearance } from '@/hooks/use-appearance';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLanguage } from '@/lib/i18n';
import type { PortfolioProfile, Project } from '@/types';

type CommandPaletteProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    profile: PortfolioProfile | null;
    projects: Project[];
    canManage: boolean;
    onNavigateSection: (sectionId: string) => void;
    onPreviewProject: (project: Project) => void;
    onAddSection: () => void;
    onAddProject: () => void;
    onSyncGithub: () => void;
    onOpenAnalytics: () => void;
    onOpenSnapshot?: () => void;
    onOpenQr?: () => void;
};

type CommandItem = {
    id: string;
    group: string;
    label: string;
    hint?: string;
    icon: React.ReactNode;
    onSelect: () => void;
};

export function CommandPalette({
    open,
    onOpenChange,
    profile,
    projects,
    canManage,
    onNavigateSection,
    onPreviewProject,
    onAddSection,
    onAddProject,
    onSyncGithub,
    onOpenAnalytics,
    onOpenSnapshot,
    onOpenQr,
}: CommandPaletteProps) {
    const { t, toggleLanguage, localized } = useLanguage();
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const [, copy] = useClipboard();
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === 'k'
            ) {
                event.preventDefault();
                onOpenChange(!open);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onOpenChange]);

    useEffect(() => {
        if (!open) {
            setQuery('');
        }
    }, [open]);

    const items = useMemo<CommandItem[]>(() => {
        const base: CommandItem[] = [
            {
                id: 'sec-about',
                group: 'Sections',
                label: t('navAbout'),
                hint: '#about',
                icon: <Terminal className="size-4 text-primary" />,
                onSelect: () => onNavigateSection('about'),
            },
            {
                id: 'sec-skills',
                group: 'Sections',
                label: t('navSkills'),
                hint: '#skills',
                icon: <Terminal className="size-4 text-primary" />,
                onSelect: () => onNavigateSection('skills'),
            },
            {
                id: 'sec-projects',
                group: 'Sections',
                label: t('navProjects'),
                hint: '#projects',
                icon: <Terminal className="size-4 text-primary" />,
                onSelect: () => onNavigateSection('projects'),
            },
            {
                id: 'sec-education',
                group: 'Sections',
                label: t('navBackground'),
                hint: '#education',
                icon: <Terminal className="size-4 text-primary" />,
                onSelect: () => onNavigateSection('education'),
            },
            {
                id: 'sec-contact',
                group: 'Sections',
                label: t('navContact'),
                hint: '#contact',
                icon: <Terminal className="size-4 text-primary" />,
                onSelect: () => onNavigateSection('contact'),
            },
            {
                id: 'act-lang',
                group: 'Actions',
                label: 'Switch Language (EN / ខ្មែរ)',
                icon: <Languages className="size-4 text-primary" />,
                onSelect: () => toggleLanguage(),
            },
            {
                id: 'act-theme',
                group: 'Actions',
                label:
                    resolvedAppearance === 'dark'
                        ? 'Switch to Light Mode'
                        : 'Switch to Dark Mode',
                icon:
                    resolvedAppearance === 'dark' ? (
                        <Sun className="size-4 text-amber-400" />
                    ) : (
                        <Moon className="size-4 text-primary" />
                    ),
                onSelect: () =>
                    updateAppearance(
                        resolvedAppearance === 'dark' ? 'light' : 'dark',
                    ),
            },
        ];

        if (onOpenSnapshot) {
            base.push({
                id: 'act-snapshot',
                group: 'Actions',
                label: t('recruiterSnapshot'),
                icon: <Briefcase className="size-4 text-primary" />,
                onSelect: onOpenSnapshot,
            });
        }

        if (onOpenQr) {
            base.push({
                id: 'act-qr',
                group: 'Actions',
                label: t('shareQrBtn'),
                icon: <QrCode className="size-4 text-primary" />,
                onSelect: onOpenQr,
            });
        }

        if (profile?.cv_url) {
            base.push({
                id: 'act-cv-pdf',
                group: 'Actions',
                label: t('resumeBtn'),
                hint: 'PDF',
                icon: <FileText className="size-4 text-primary" />,
                onSelect: () => {
                    window.open(
                        profile.cv_url as string,
                        '_blank',
                        'noopener,noreferrer',
                    );
                },
            });
        }

        if (profile?.email) {
            base.push({
                id: 'act-copy-email',
                group: 'Actions',
                label: `${t('copy')}: ${profile.email}`,
                icon: <Copy className="size-4 text-primary" />,
                onSelect: () => {
                    void copy(profile.email);
                },
            });
        }

        if (canManage) {
            base.push(
                {
                    id: 'adm-section',
                    group: 'Admin Studio',
                    label: t('addSectionShort'),
                    icon: <Layers className="size-4 text-emerald-500" />,
                    onSelect: onAddSection,
                },
                {
                    id: 'adm-project',
                    group: 'Admin Studio',
                    label: t('addProjectShort'),
                    icon: <FolderPlus className="size-4 text-emerald-500" />,
                    onSelect: onAddProject,
                },
                {
                    id: 'adm-gh',
                    group: 'Admin Studio',
                    label: t('syncGithub'),
                    icon: <Github className="size-4 text-emerald-500" />,
                    onSelect: onSyncGithub,
                },
                {
                    id: 'adm-analytics',
                    group: 'Admin Studio',
                    label: t('analyticsBtn'),
                    icon: <BarChart3 className="size-4 text-emerald-500" />,
                    onSelect: onOpenAnalytics,
                },
            );
        }

        for (const project of projects) {
            const title = localized(project, 'title', project.title);
            base.push({
                id: `proj-${project.id}`,
                group: 'Projects',
                label: title,
                hint: project.tech_stack.slice(0, 3).join(' · '),
                icon: <Eye className="size-4 text-primary" />,
                onSelect: () => onPreviewProject(project),
            });
        }

        return base;
    }, [
        projects,
        profile,
        canManage,
        resolvedAppearance,
        t,
        localized,
        onNavigateSection,
        onPreviewProject,
        onAddSection,
        onAddProject,
        onSyncGithub,
        onOpenAnalytics,
        toggleLanguage,
        updateAppearance,
        copy,
    ]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) {
            return items;
        }
        return items.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.group.toLowerCase().includes(q) ||
                (item.hint ?? '').toLowerCase().includes(q),
        );
    }, [items, query]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl">
                <DialogHeader className="sr-only">
                    <DialogTitle>{t('commandPaletteTitle')}</DialogTitle>
                </DialogHeader>
                <div className="flex items-center border-b border-border px-3">
                    <Search className="mr-2 size-4 shrink-0 text-muted-foreground" />
                    <Input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('commandPalettePlaceholder')}
                        className="border-0 bg-transparent px-0 py-3 font-mono text-sm focus-visible:ring-0"
                    />
                    <span className="hidden items-center gap-1 border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
                        <Command className="size-2.5" />K
                    </span>
                </div>

                <div className="max-h-80 overflow-y-auto p-2">
                    {filtered.length === 0 ? (
                        <p className="p-6 text-center font-mono text-xs text-muted-foreground">
                            {t('noMatchingProjects')}
                        </p>
                    ) : (
                        <div className="space-y-1">
                            {filtered.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                        onOpenChange(false);
                                        item.onSelect();
                                    }}
                                    className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
                                >
                                    <span className="flex min-w-0 items-center gap-2.5">
                                        {item.icon}
                                        <span className="truncate font-medium text-foreground">
                                            {item.label}
                                        </span>
                                    </span>
                                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                                        {item.hint ?? item.group}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
