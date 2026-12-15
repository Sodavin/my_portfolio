import { useMemo } from 'react';
import {
    Briefcase,
    Check,
    Contact,
    Copy,
    Download,
    ExternalLink,
    FileText,
    Github,
    GraduationCap,
    Linkedin,
    MapPin,
    QrCode,
    Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLanguage } from '@/lib/i18n';
import { generateQrMatrix } from '@/lib/qr';
import type {
    Certificate,
    Education,
    PortfolioProfile,
    Project,
    Skill,
} from '@/types';

export function downloadProfileVcard(profile: PortfolioProfile): void {
    const nameParts = profile.full_name.trim().split(/\s+/);
    const firstName = nameParts[0] ?? 'Preap';
    const lastName = nameParts.slice(1).join(' ') || 'Sodavin';
    const currentUrl =
        typeof window !== 'undefined' ? window.location.origin : '';

    const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${profile.full_name}`,
        `N:${lastName};${firstName};;;`,
        `TITLE:${profile.headline}`,
        `EMAIL;TYPE=INTERNET:${profile.email}`,
        profile.phone ? `TEL;TYPE=CELL:${profile.phone}` : '',
        profile.location ? `ADR;TYPE=HOME:;;${profile.location};;;;` : '',
        currentUrl ? `URL:${currentUrl}` : '',
        profile.github_url
            ? `X-SOCIALPROFILE;TYPE=github:${profile.github_url}`
            : '',
        profile.linkedin_url
            ? `X-SOCIALPROFILE;TYPE=linkedin:${profile.linkedin_url}`
            : '',
        'END:VCARD',
    ].filter(Boolean);

    const blob = new Blob([lines.join('\r\n')], {
        type: 'text/vcard;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.full_name.replace(/\s+/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

type ShareQrVcardModalProps = {
    open: boolean;
    profile: PortfolioProfile | null;
    shareUrl: string;
    onClose: () => void;
};

export function ShareQrVcardModal({
    open,
    profile,
    shareUrl,
    onClose,
}: ShareQrVcardModalProps) {
    const { t } = useLanguage();
    const [copiedText, copy] = useClipboard();

    const matrix = useMemo(
        () => generateQrMatrix(shareUrl || 'https://sodavin.dev'),
        [shareUrl],
    );

    const size = matrix.length;
    const isUrlCopied = copiedText === shareUrl;

    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <QrCode className="size-5 text-primary" />
                        {t('shareQrTitle')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('shareQrSubtitle')}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-5">
                    <div className="flex flex-col items-center justify-center border border-border bg-white p-5">
                        <svg
                            viewBox={`0 0 ${size} ${size}`}
                            className="size-48"
                            shapeRendering="crispEdges"
                            role="img"
                            aria-label={`QR code for ${shareUrl}`}
                        >
                            <rect width={size} height={size} fill="#ffffff" />
                            {matrix.map((row, y) =>
                                row.map((dark, x) =>
                                    dark ? (
                                        <rect
                                            key={`${y}-${x}`}
                                            x={x}
                                            y={y}
                                            width={1}
                                            height={1}
                                            fill="#09090b"
                                        />
                                    ) : null,
                                ),
                            )}
                        </svg>
                        <p className="mt-3 max-w-full truncate font-mono text-[11px] text-zinc-600">
                            {shareUrl}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => void copy(shareUrl)}
                            className="flex-1 gap-1.5 font-mono text-xs"
                        >
                            {isUrlCopied ? (
                                <>
                                    <Check className="size-3.5 text-emerald-500" />
                                    {t('copied')}
                                </>
                            ) : (
                                <>
                                    <Copy className="size-3.5" />
                                    {t('copy')} URL
                                </>
                            )}
                        </Button>
                        {profile && (
                            <Button
                                type="button"
                                onClick={() => downloadProfileVcard(profile)}
                                className="flex-1 gap-1.5 font-mono text-xs"
                            >
                                <Contact className="size-3.5" />
                                {t('saveVcard')}
                            </Button>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

type RecruiterSnapshotModalProps = {
    open: boolean;
    profile: PortfolioProfile | null;
    projects: Project[];
    skills: Skill[];
    educations: Education[];
    certificates: Certificate[];
    onClose: () => void;
    onOpenQr: () => void;
    onTrackCvDownload: (label: string) => void;
};

export function RecruiterSnapshotModal({
    open,
    profile,
    projects,
    skills,
    educations,
    certificates,
    onClose,
    onOpenQr,
    onTrackCvDownload,
}: RecruiterSnapshotModalProps) {
    const { t, localized, tx } = useLanguage();
    const [copiedText, copy] = useClipboard();

    if (!profile) {
        return null;
    }

    const visibleProjects = projects.filter((p) => p.is_visible);
    const featuredProjects = visibleProjects.filter((p) => p.is_featured);
    const primaryEdu = educations[0];
    const englishCert = certificates.find((c) =>
        c.title.toLowerCase().includes('ielts'),
    );

    const skillGroups = Array.from(
        skills.reduce<Map<string, string[]>>((acc, s) => {
            const list = acc.get(s.category) ?? [];
            list.push(s.name);
            acc.set(s.category, list);
            return acc;
        }, new Map()),
    );

    const recruiterPlainSummary = [
        `${profile.full_name} — ${profile.headline}`,
        profile.availability_badge
            ? `Status: ${profile.availability_badge}`
            : '',
        profile.location ? `Location: ${profile.location}` : '',
        primaryEdu
            ? `Education: ${primaryEdu.degree} @ ${primaryEdu.institution} (${primaryEdu.period})`
            : '',
        englishCert ? `English: ${englishCert.title}` : '',
        `Shipped Projects: ${visibleProjects.length} (${featuredProjects.map((p) => p.title).join(', ')})`,
        `Key Stack: ${skills
            .slice(0, 12)
            .map((s) => s.name)
            .join(', ')}`,
        `Email: ${profile.email}`,
        profile.phone ? `Phone: ${profile.phone}` : '',
        profile.github_url ? `GitHub: ${profile.github_url}` : '',
        profile.linkedin_url ? `LinkedIn: ${profile.linkedin_url}` : '',
    ]
        .filter(Boolean)
        .join('\n');

    const isSummaryCopied = copiedText === recruiterPlainSummary;

    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="flex max-h-[88vh] flex-col sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Briefcase className="size-5 text-primary" />
                        {t('recruiterSnapshot')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('recruiterSnapshotSub')}
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 space-y-4 overflow-y-auto pr-1">
                    <div className="border border-border bg-muted/20 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold text-foreground">
                                    {profile.full_name}
                                </h3>
                                <p className="font-mono text-xs text-primary">
                                    {localized(
                                        profile,
                                        'headline',
                                        profile.headline,
                                    )}
                                </p>
                            </div>
                            {profile.availability_badge && (
                                <span className="inline-flex items-center gap-1.5 border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                                    <span className="size-1.5 bg-emerald-500" />
                                    {localized(
                                        profile,
                                        'availability_badge',
                                        profile.availability_badge,
                                    )}
                                </span>
                            )}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
                            {profile.location && (
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="size-3.5 text-primary" />
                                    {profile.location}
                                </span>
                            )}
                            {primaryEdu && (
                                <span className="inline-flex items-center gap-1">
                                    <GraduationCap className="size-3.5 text-primary" />
                                    {localized(
                                        primaryEdu,
                                        'degree',
                                        primaryEdu.degree,
                                    )}{' '}
                                    · {primaryEdu.institution}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                        <div className="border border-border bg-card p-3">
                            <p className="font-mono text-[11px] text-muted-foreground">
                                Projects
                            </p>
                            <p className="mt-0.5 text-xl font-bold text-foreground">
                                {visibleProjects.length}
                            </p>
                        </div>
                        <div className="border border-border bg-card p-3">
                            <p className="font-mono text-[11px] text-muted-foreground">
                                Skills Tracked
                            </p>
                            <p className="mt-0.5 text-xl font-bold text-foreground">
                                {skills.length}
                            </p>
                        </div>
                        <div className="border border-border bg-card p-3">
                            <p className="font-mono text-[11px] text-muted-foreground">
                                English
                            </p>
                            <p className="mt-0.5 text-xl font-bold text-foreground">
                                {englishCert ? 'IELTS 6.5' : 'Fluent'}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2 border border-border p-4">
                        <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                            <Sparkles className="size-3.5 text-primary" />
                            Core Stack Overview
                        </h4>
                        <div className="grid gap-2 sm:grid-cols-2">
                            {skillGroups.map(([category, items]) => (
                                <div key={category} className="text-xs">
                                    <span className="font-semibold text-foreground">
                                        {tx(category)}:{' '}
                                    </span>
                                    <span className="text-muted-foreground">
                                        {items.slice(0, 5).join(', ')}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {featuredProjects.length > 0 && (
                        <div className="space-y-2 border border-border p-4">
                            <h4 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Highlighted Work
                            </h4>
                            <div className="space-y-2">
                                {featuredProjects.slice(0, 3).map((project) => (
                                    <div
                                        key={project.id}
                                        className="flex flex-wrap items-center justify-between gap-2 text-xs"
                                    >
                                        <span className="font-medium text-foreground">
                                            {localized(
                                                project,
                                                'title',
                                                project.title,
                                            )}
                                        </span>
                                        <Badge
                                            variant="secondary"
                                            className="font-mono text-[10px]"
                                        >
                                            {project.tech_stack
                                                .slice(0, 3)
                                                .join(' · ')}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => void copy(recruiterPlainSummary)}
                            className="gap-1.5 font-mono text-xs"
                        >
                            {isSummaryCopied ? (
                                <>
                                    <Check className="size-3.5 text-emerald-500" />
                                    {t('copied')}
                                </>
                            ) : (
                                <>
                                    <Copy className="size-3.5" />
                                    {t('copyRecruiterSummary')}
                                </>
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => downloadProfileVcard(profile)}
                            className="gap-1.5 font-mono text-xs"
                        >
                            <Download className="size-3.5" />
                            {t('saveVcard')}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                onClose();
                                onOpenQr();
                            }}
                            className="gap-1.5 font-mono text-xs"
                        >
                            <QrCode className="size-3.5" />
                            {t('shareQrBtn')}
                        </Button>
                        {profile.cv_url && (
                            <Button
                                size="sm"
                                asChild
                                className="gap-1.5 font-mono text-xs"
                            >
                                <a
                                    href={profile.cv_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        onTrackCvDownload(
                                            'Recruiter Snapshot CV',
                                        )
                                    }
                                >
                                    <FileText className="size-3.5" />
                                    {t('resumeBtn')} PDF
                                </a>
                            </Button>
                        )}
                        {profile.github_url && (
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="gap-1.5 font-mono text-xs"
                            >
                                <a
                                    href={profile.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Github className="size-3.5" />
                                    GitHub
                                    <ExternalLink className="size-3" />
                                </a>
                            </Button>
                        )}
                        {profile.linkedin_url && (
                            <Button
                                variant="ghost"
                                size="sm"
                                asChild
                                className="gap-1.5 font-mono text-xs"
                            >
                                <a
                                    href={profile.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Linkedin className="size-3.5" />
                                    LinkedIn
                                    <ExternalLink className="size-3" />
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
