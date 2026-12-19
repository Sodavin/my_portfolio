import { useMemo } from 'react';
import {
    ArrowDown,
    ArrowUp,
    Award,
    Briefcase,
    Code2,
    Cpu,
    Database,
    ExternalLink,
    GraduationCap,
    Layers,
    Network,
    Pencil,
    Plus,
    Server,
    Sparkles,
    Terminal,
    Trash2,
    Wrench,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';
import { SectionHeader, StaggerItem } from './stagger';
export function AboutSection({
    profile,
    meta,
    canEdit,
    onEditProfile,
    onEditSectionMeta,
}) {
    const { t, tx, localized } = useLanguage();
    const isHidden = meta?.visible === false;
    if (isHidden && !canEdit) {
        return null;
    }
    const aboutImage = profile.about_image_url || profile.avatar_url;
    return (
        <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow={t('aboutEyebrow')}
                title={tx(meta?.title || 'About & Engineering Focus')}
                subtitle={tx(
                    meta?.subtitle ||
                        'Full-stack development, Linux server deployment on aaPanel, and Cisco networking.',
                )}
                canEdit={canEdit}
                isHidden={isHidden}
                onEdit={onEditSectionMeta}
                actions={
                    canEdit ? (
                        <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={onEditProfile}
                            className="gap-1.5"
                        >
                            <Pencil className="size-3.5" />
                            {t('editAboutPhoto')}
                        </Button>
                    ) : undefined
                }
            />

            <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                <StaggerItem index={0} className="flex h-full">
                    <div className="flex h-full w-full flex-col border border-border/80 bg-card">
                        <div className="relative min-h-[300px] flex-1 overflow-hidden bg-muted">
                            {aboutImage ? (
                                <img
                                    src={aboutImage}
                                    alt={profile.full_name}
                                    className="h-full w-full object-cover object-top lg:absolute lg:inset-0"
                                />
                            ) : (
                                <div className="tech-grid-bg flex h-full min-h-[300px] items-center justify-center">
                                    <Terminal className="size-12 text-primary/50" />
                                </div>
                            )}
                        </div>
                        <div className="flex items-center justify-between border-t border-border/80 bg-muted/40 px-4 py-3">
                            <div>
                                <p className="text-xs font-semibold text-foreground">
                                    {profile.full_name}
                                </p>
                                <p className="font-mono text-[11px] text-primary">
                                    {profile.birth_date || 'Computer Science'}
                                </p>
                            </div>
                            <Badge
                                variant="secondary"
                                className="font-mono text-[11px]"
                            >
                                @{profile.handle}
                            </Badge>
                        </div>
                    </div>
                </StaggerItem>

                <StaggerItem
                    index={1}
                    className="flex flex-col justify-between space-y-6"
                >
                    <div className="space-y-3">
                        <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                            {localized(
                                profile,
                                'about_heading',
                                profile.about_heading ||
                                    'Building practical full-stack applications',
                            )}
                        </h3>
                        <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground sm:text-base">
                            {localized(
                                profile,
                                'about_text',
                                profile.about_text || profile.bio,
                            )}
                        </p>
                    </div>

                    {profile.about_highlights &&
                        profile.about_highlights.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                {profile.about_highlights.map((stat, idx) => (
                                    <div
                                        key={`${stat.label}-${idx}`}
                                        className="border border-border/80 bg-card p-4 transition-colors hover:border-primary/45"
                                    >
                                        <p className="font-mono text-xs text-muted-foreground">
                                            {tx(stat.label)}
                                        </p>
                                        <p className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                                            {tx(stat.value)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                </StaggerItem>
            </div>
        </section>
    );
}
function CategoryIcon({ category }) {
    const normalized = category.toLowerCase();
    if (normalized.includes('program')) {
        return <Code2 className="size-4 text-primary" />;
    }
    if (normalized.includes('front')) {
        return <Layers className="size-4 text-primary" />;
    }
    if (normalized.includes('back')) {
        return <Cpu className="size-4 text-primary" />;
    }
    if (normalized.includes('data')) {
        return <Database className="size-4 text-primary" />;
    }
    if (normalized.includes('network') || normalized.includes('cisco')) {
        return <Network className="size-4 text-primary" />;
    }
    if (normalized.includes('server') || normalized.includes('deploy')) {
        return <Server className="size-4 text-primary" />;
    }
    if (normalized.includes('soft')) {
        return <Sparkles className="size-4 text-primary" />;
    }
    return <Wrench className="size-4 text-primary" />;
}
export function SkillsSection({
    skills,
    meta,
    canEdit,
    onEditSectionMeta,
    onAdd,
    onEdit,
    onDelete,
    onMove,
    activeSkillFilter,
    onSelectSkill,
}) {
    const { t, tx, localized } = useLanguage();
    const grouped = useMemo(() => {
        const map = new Map();
        for (const skill of skills) {
            const existing = map.get(skill.category) ?? [];
            existing.push(skill);
            map.set(skill.category, existing);
        }
        return Array.from(map.entries());
    }, [skills]);
    const isHidden = meta?.visible === false;
    if (isHidden && !canEdit) {
        return null;
    }
    return (
        <section id="skills" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow={t('skillsEyebrow')}
                title={tx(meta?.title || 'Technical Arsenal & Soft Skills')}
                subtitle={tx(
                    meta?.subtitle ||
                        'Programming, full-stack frameworks, databases, aaPanel deployment, Cisco networking, and soft skills.',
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
                            {t('addSkill')}
                        </Button>
                    ) : undefined
                }
            />

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {grouped.map(([category, items], groupIdx) => (
                    <StaggerItem key={category} index={groupIdx}>
                        <div className="flex h-full flex-col gap-4 border border-border/80 bg-card p-5 transition-colors hover:border-primary/45">
                            <div className="flex items-center justify-between border-b border-border/60 pb-3">
                                <div className="flex items-center gap-2">
                                    <CategoryIcon category={category} />
                                    <h3 className="font-semibold text-foreground">
                                        {tx(category)}
                                    </h3>
                                </div>
                                <Badge
                                    variant="secondary"
                                    className="font-mono text-xs"
                                >
                                    {items.length}
                                </Badge>
                            </div>

                            <div className="space-y-3">
                                {items.map((skill) => (
                                    <div key={skill.id} className="space-y-1.5">
                                        <div className="flex items-center justify-between gap-2 text-sm">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onSelectSkill?.(skill.name)
                                                }
                                                title="Click to filter projects using this skill"
                                                className={`cursor-pointer text-left font-medium transition-colors hover:text-primary ${
                                                    activeSkillFilter ===
                                                    skill.name
                                                        ? 'text-primary underline underline-offset-4'
                                                        : 'text-foreground'
                                                }`}
                                            >
                                                {localized(
                                                    skill,
                                                    'name',
                                                    skill.name,
                                                )}
                                            </button>
                                            <div className="flex items-center gap-1">
                                                <span className="font-mono text-xs text-muted-foreground">
                                                    {skill.proficiency}%
                                                </span>
                                                {canEdit && (
                                                    <>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onMove(
                                                                    skill,
                                                                    -1,
                                                                )
                                                            }
                                                            className="p-1 text-muted-foreground hover:text-foreground"
                                                            aria-label={`Move ${skill.name} up`}
                                                        >
                                                            <ArrowUp className="size-3" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onMove(skill, 1)
                                                            }
                                                            className="p-1 text-muted-foreground hover:text-foreground"
                                                            aria-label={`Move ${skill.name} down`}
                                                        >
                                                            <ArrowDown className="size-3" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onEdit(skill)
                                                            }
                                                            className="p-1 text-primary hover:bg-primary/10"
                                                            aria-label={`Edit ${skill.name}`}
                                                        >
                                                            <Pencil className="size-3" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                onDelete(skill)
                                                            }
                                                            className="p-1 text-destructive hover:bg-destructive/10"
                                                            aria-label={`Delete ${skill.name}`}
                                                        >
                                                            <Trash2 className="size-3" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <div className="h-1.5 overflow-hidden bg-muted">
                                            <div
                                                className="h-full bg-gradient-to-r from-primary to-emerald-400 transition-all duration-500"
                                                style={{
                                                    width: `${skill.proficiency}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </StaggerItem>
                ))}
            </div>
        </section>
    );
}
export function WorkExperienceSection({
    experiences,
    meta,
    canEdit,
    onEditMeta,
    onAdd,
    onEdit,
    onDelete,
    onMove,
}) {
    const { t, tx, localized } = useLanguage();
    const isHidden = meta?.visible === false;
    if (isHidden && !canEdit) {
        return null;
    }
    return (
        <section
            id="experience"
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6"
        >
            <SectionHeader
                eyebrow={t('experienceEyebrow')}
                title={tx(meta?.title || 'Work Experience')}
                subtitle={tx(
                    meta?.subtitle ||
                        'Professional employment background and internship readiness.',
                )}
                canEdit={canEdit}
                isHidden={isHidden}
                onEdit={onEditMeta}
                actions={
                    canEdit ? (
                        <Button
                            type="button"
                            size="sm"
                            onClick={onAdd}
                            className="gap-1.5"
                        >
                            <Plus className="size-4" />
                            {t('addExperience')}
                        </Button>
                    ) : undefined
                }
            />

            {experiences.length === 0 ? (
                <StaggerItem index={0}>
                    <div className="border border-border/80 bg-card p-6 sm:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center border border-primary/25 bg-primary/10 text-primary">
                                    <Briefcase className="size-4" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                                        {t('noWorkExperienceTitle')}
                                    </h3>
                                    <p className="font-mono text-xs text-muted-foreground">
                                        Western University · Full-Stack &amp;
                                        Infrastructure Track
                                    </p>
                                </div>
                            </div>

                            <Badge className="border border-emerald-500/35 bg-emerald-500/10 font-mono text-xs text-emerald-700 hover:bg-emerald-500/15 dark:text-emerald-300">
                                {t('noWorkExperienceBadge')}
                            </Badge>
                        </div>

                        <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted-foreground">
                            {t('noWorkExperienceBody')}
                        </p>
                    </div>
                </StaggerItem>
            ) : (
                <div className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-border/80 sm:before:left-6">
                    {experiences.map((exp, index) => (
                        <StaggerItem key={exp.id} index={index}>
                            <div className="relative pl-12 sm:pl-16">
                                <span className="absolute top-6 left-3 flex size-4 items-center justify-center border-2 border-primary bg-background sm:left-4">
                                    <span className="size-1.5 bg-primary" />
                                </span>

                                <div className="border border-border/80 bg-card p-5 transition-colors hover:border-primary/45 sm:p-6">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Briefcase className="size-4 text-primary" />
                                                <h3 className="text-lg font-semibold text-foreground">
                                                    {localized(
                                                        exp,
                                                        'role',
                                                        exp.role,
                                                    )}
                                                </h3>
                                            </div>
                                            <p className="text-sm font-medium text-primary">
                                                {exp.company}
                                                {exp.location
                                                    ? ` · ${exp.location}`
                                                    : ''}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge
                                                variant="secondary"
                                                className="font-mono text-xs"
                                            >
                                                {exp.period}
                                            </Badge>
                                            {exp.employment_type && (
                                                <Badge className="bg-primary/15 font-mono text-xs text-primary hover:bg-primary/20">
                                                    {tx(exp.employment_type)}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>

                                    {exp.description && (
                                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                            {localized(
                                                exp,
                                                'description',
                                                exp.description,
                                            )}
                                        </p>
                                    )}

                                    {canEdit && (
                                        <div className="mt-4 flex justify-between gap-1.5 border-t border-dashed border-border/70 pt-3">
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onMove(exp, -1)
                                                    }
                                                    className="size-7"
                                                    aria-label="Move experience up"
                                                >
                                                    <ArrowUp className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onMove(exp, 1)
                                                    }
                                                    className="size-7"
                                                    aria-label="Move experience down"
                                                >
                                                    <ArrowDown className="size-3.5" />
                                                </Button>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => onEdit(exp)}
                                                    className="h-7 gap-1 px-2.5 text-xs text-primary"
                                                >
                                                    <Pencil className="size-3" />
                                                    {t('edit')}
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onDelete(exp)
                                                    }
                                                    className="h-7 gap-1 px-2.5 text-xs text-destructive"
                                                >
                                                    <Trash2 className="size-3" />
                                                    {t('delete')}
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </div>
            )}
        </section>
    );
}
export function BackgroundSection({
    educations,
    certificates,
    educationMeta,
    certificateMeta,
    canEdit,
    onEditEducationMeta,
    onEditCertificateMeta,
    onAddEducation,
    onEditEducation,
    onDeleteEducation,
    onMoveEducation,
    onAddCertificate,
    onEditCertificate,
    onDeleteCertificate,
    onMoveCertificate,
}) {
    const { t, tx, localized } = useLanguage();
    const showEducation = educationMeta?.visible !== false || canEdit;
    const showCertificates = certificateMeta?.visible !== false || canEdit;
    return (
        <div
            id="background"
            className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6"
        >
            {showEducation && (
                <section id="education">
                    <SectionHeader
                        eyebrow={t('educationEyebrow')}
                        title={tx(
                            educationMeta?.title ||
                                'Education & Academic Journey',
                        )}
                        subtitle={tx(
                            educationMeta?.subtitle ||
                                'Computer Science foundation and English proficiency.',
                        )}
                        canEdit={canEdit}
                        isHidden={educationMeta?.visible === false}
                        onEdit={onEditEducationMeta}
                        actions={
                            canEdit ? (
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={onAddEducation}
                                    className="gap-1.5"
                                >
                                    <Plus className="size-4" />
                                    {t('addEducation')}
                                </Button>
                            ) : undefined
                        }
                    />

                    <div className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-border/80 sm:before:left-6">
                        {educations.map((edu, index) => (
                            <StaggerItem key={edu.id} index={index}>
                                <div className="relative pl-12 sm:pl-16">
                                    <span className="absolute top-6 left-3 flex size-4 items-center justify-center border-2 border-primary bg-background sm:left-4">
                                        <span className="size-1.5 bg-primary" />
                                    </span>

                                    <div className="border border-border/80 bg-card p-5 transition-colors hover:border-primary/45 sm:p-6">
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <GraduationCap className="size-4 text-primary" />
                                                    <h3 className="text-lg font-semibold text-foreground">
                                                        {localized(
                                                            edu,
                                                            'degree',
                                                            edu.degree,
                                                        )}
                                                    </h3>
                                                </div>
                                                <p className="text-sm font-medium text-primary">
                                                    {edu.institution}
                                                    {edu.location
                                                        ? ` · ${edu.location}`
                                                        : ''}
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2">
                                                <Badge
                                                    variant="secondary"
                                                    className="font-mono text-xs"
                                                >
                                                    {edu.period}
                                                </Badge>
                                                {edu.grade && (
                                                    <Badge className="bg-primary/15 font-mono text-xs text-primary hover:bg-primary/20">
                                                        {tx(edu.grade)}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>

                                        {edu.description && (
                                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                                {localized(
                                                    edu,
                                                    'description',
                                                    edu.description,
                                                )}
                                            </p>
                                        )}

                                        {canEdit && (
                                            <div className="mt-4 flex justify-between gap-1.5 border-t border-dashed border-border/70 pt-3">
                                                <div className="flex items-center gap-1">
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMoveEducation(
                                                                edu,
                                                                -1,
                                                            )
                                                        }
                                                        className="size-7"
                                                        aria-label="Move education up"
                                                    >
                                                        <ArrowUp className="size-3.5" />
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="icon"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onMoveEducation(
                                                                edu,
                                                                1,
                                                            )
                                                        }
                                                        className="size-7"
                                                        aria-label="Move education down"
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
                                                            onEditEducation(edu)
                                                        }
                                                        className="h-7 gap-1 px-2.5 text-xs text-primary"
                                                    >
                                                        <Pencil className="size-3" />
                                                        {t('edit')}
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() =>
                                                            onDeleteEducation(
                                                                edu,
                                                            )
                                                        }
                                                        className="h-7 gap-1 px-2.5 text-xs text-destructive"
                                                    >
                                                        <Trash2 className="size-3" />
                                                        {t('delete')}
                                                    </Button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </div>
                </section>
            )}

            {showCertificates && (
                <section id="certificates">
                    <SectionHeader
                        eyebrow={t('certificatesEyebrow')}
                        title={tx(
                            certificateMeta?.title ||
                                'Certificates & Credentials',
                        )}
                        subtitle={tx(
                            certificateMeta?.subtitle ||
                                'Verified academic and language achievements.',
                        )}
                        canEdit={canEdit}
                        isHidden={certificateMeta?.visible === false}
                        onEdit={onEditCertificateMeta}
                        actions={
                            canEdit ? (
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={onAddCertificate}
                                    className="gap-1.5"
                                >
                                    <Plus className="size-4" />
                                    {t('addCertificate')}
                                </Button>
                            ) : undefined
                        }
                    />

                    <div className="grid gap-5 md:grid-cols-2">
                        {certificates.map((cert, index) => (
                            <StaggerItem key={cert.id} index={index}>
                                <div className="flex h-full flex-col justify-between gap-4 border border-border/80 bg-card p-6 transition-colors hover:border-primary/45">
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex size-9 items-center justify-center border border-primary/25 bg-primary/10 text-primary">
                                                    <Award className="size-4" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-foreground">
                                                        {localized(
                                                            cert,
                                                            'title',
                                                            cert.title,
                                                        )}
                                                    </h3>
                                                    {cert.issuer && (
                                                        <p className="text-xs text-muted-foreground">
                                                            {cert.issuer}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            {cert.issued_date && (
                                                <Badge
                                                    variant="secondary"
                                                    className="font-mono text-xs"
                                                >
                                                    {cert.issued_date}
                                                </Badge>
                                            )}
                                        </div>

                                        {cert.image_url && (
                                            <div className="overflow-hidden border border-border/70">
                                                <img
                                                    src={cert.image_url}
                                                    alt={cert.title}
                                                    className="max-h-48 w-full object-cover"
                                                />
                                            </div>
                                        )}

                                        {cert.credential_summary && (
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                {localized(
                                                    cert,
                                                    'credential_summary',
                                                    cert.credential_summary,
                                                )}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                                        {cert.credential_url ? (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                            >
                                                <a
                                                    href={cert.credential_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="gap-1.5 font-mono text-xs"
                                                >
                                                    <ExternalLink className="size-3.5" />
                                                    {t('verifyCredential')}
                                                </a>
                                            </Button>
                                        ) : (
                                            <span />
                                        )}

                                        {canEdit && (
                                            <div className="flex items-center gap-1">
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onMoveCertificate(
                                                            cert,
                                                            -1,
                                                        )
                                                    }
                                                    className="size-7"
                                                    aria-label="Move certificate up"
                                                >
                                                    <ArrowUp className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="icon"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onMoveCertificate(
                                                            cert,
                                                            1,
                                                        )
                                                    }
                                                    className="size-7"
                                                    aria-label="Move certificate down"
                                                >
                                                    <ArrowDown className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onEditCertificate(cert)
                                                    }
                                                    className="h-7 gap-1 px-2.5 text-xs text-primary"
                                                >
                                                    <Pencil className="size-3" />
                                                    {t('edit')}
                                                </Button>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() =>
                                                        onDeleteCertificate(
                                                            cert,
                                                        )
                                                    }
                                                    className="h-7 gap-1 px-2.5 text-xs text-destructive"
                                                >
                                                    <Trash2 className="size-3" />
                                                    {t('delete')}
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </StaggerItem>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
