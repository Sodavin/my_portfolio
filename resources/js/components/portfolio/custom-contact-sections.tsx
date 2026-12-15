import { useForm } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowUp,
    Check,
    Contact,
    Copy,
    ExternalLink,
    Github,
    Linkedin,
    Mail,
    MapPin,
    Pencil,
    Phone,
    Plus,
    QrCode,
    Send,
    Trash2,
} from 'lucide-react';
import ContactMessageController from '@/actions/App/Http/Controllers/Portfolio/ContactMessageController';
import InputError from '@/components/input-error';
import { downloadProfileVcard } from '@/components/portfolio/viewer-modals';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type {
    PortfolioProfile,
    PortfolioSection,
    SectionMetaEntry,
} from '@/types';
import { SectionHeader, StaggerItem } from './stagger';

type CustomSectionsListProps = {
    sections: PortfolioSection[];
    canEdit: boolean;
    onAddSection: () => void;
    onEditSection: (section: PortfolioSection) => void;
    onDeleteSection: (section: PortfolioSection) => void;
    onMoveSection: (section: PortfolioSection, direction: -1 | 1) => void;
};

export function CustomSectionsList({
    sections,
    canEdit,
    onAddSection,
    onEditSection,
    onDeleteSection,
    onMoveSection,
}: CustomSectionsListProps) {
    const { t, localized } = useLanguage();

    if (sections.length === 0 && !canEdit) {
        return null;
    }

    return (
        <div className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-6">
            {sections.map((section, sectionIdx) => (
                <section
                    key={section.id}
                    className={cn(!section.is_visible && 'opacity-65')}
                >
                    <SectionHeader
                        eyebrow={section.badge || 'SECTION'}
                        title={localized(section, 'title', section.title)}
                        subtitle={localized(
                            section,
                            'subtitle',
                            section.subtitle,
                        )}
                        canEdit={canEdit}
                        isHidden={!section.is_visible}
                        onEdit={() => onEditSection(section)}
                        actions={
                            canEdit ? (
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="outline"
                                        disabled={sectionIdx === 0}
                                        onClick={() =>
                                            onMoveSection(section, -1)
                                        }
                                        className="size-8"
                                        aria-label="Move section up"
                                    >
                                        <ArrowUp className="size-3.5" />
                                    </Button>
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="outline"
                                        disabled={
                                            sectionIdx === sections.length - 1
                                        }
                                        onClick={() =>
                                            onMoveSection(section, 1)
                                        }
                                        className="size-8"
                                        aria-label="Move section down"
                                    >
                                        <ArrowDown className="size-3.5" />
                                    </Button>
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => onDeleteSection(section)}
                                        className="gap-1.5 text-destructive hover:bg-destructive/10"
                                    >
                                        <Trash2 className="size-3.5" />
                                        {t('deleteSection')}
                                    </Button>
                                </div>
                            ) : undefined
                        }
                    />

                    {section.layout_type === 'cards_grid' && (
                        <div className="space-y-6">
                            {section.content && (
                                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                                    {localized(
                                        section,
                                        'content',
                                        section.content,
                                    )}
                                </p>
                            )}
                            {section.image_url && (
                                <div className="overflow-hidden border border-border/80">
                                    <img
                                        src={section.image_url}
                                        alt={localized(
                                            section,
                                            'title',
                                            section.title,
                                        )}
                                        className="max-h-80 w-full object-cover"
                                    />
                                </div>
                            )}
                            {section.items && section.items.length > 0 && (
                                <div className="grid gap-5 md:grid-cols-3">
                                    {section.items.map((item, idx) => (
                                        <StaggerItem key={idx} index={idx}>
                                            <div className="flex h-full flex-col gap-2 border border-border/80 bg-card p-6 transition-colors hover:border-primary/45">
                                                {item.tag && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="w-fit font-mono text-[11px]"
                                                    >
                                                        {item.tag}
                                                    </Badge>
                                                )}
                                                <h3 className="text-base font-semibold text-foreground">
                                                    {item.title}
                                                </h3>
                                                {item.subtitle && (
                                                    <p className="font-mono text-xs text-primary">
                                                        {item.subtitle}
                                                    </p>
                                                )}
                                                {item.description && (
                                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                        </StaggerItem>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {section.layout_type === 'text_image' && (
                        <div className="grid items-center gap-8 border border-border/80 bg-card p-6 lg:grid-cols-2 lg:p-8">
                            <div className="space-y-4">
                                {section.content && (
                                    <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90 sm:text-base">
                                        {localized(
                                            section,
                                            'content',
                                            section.content,
                                        )}
                                    </p>
                                )}
                                {section.cta_label && section.cta_url && (
                                    <Button
                                        asChild
                                        size="sm"
                                        className="gap-1.5"
                                    >
                                        <a
                                            href={section.cta_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <ExternalLink className="size-3.5" />
                                            {localized(
                                                section,
                                                'cta_label',
                                                section.cta_label,
                                            )}
                                        </a>
                                    </Button>
                                )}
                            </div>
                            {section.image_url && (
                                <div className="overflow-hidden border border-border/70">
                                    <img
                                        src={section.image_url}
                                        alt={localized(
                                            section,
                                            'title',
                                            section.title,
                                        )}
                                        className="max-h-80 w-full object-cover"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {section.layout_type === 'rich_text' && (
                        <div className="space-y-4 border border-border/80 bg-card p-6 sm:p-8">
                            {section.image_url && (
                                <div className="overflow-hidden border border-border/70">
                                    <img
                                        src={section.image_url}
                                        alt={localized(
                                            section,
                                            'title',
                                            section.title,
                                        )}
                                        className="max-h-72 w-full object-cover"
                                    />
                                </div>
                            )}
                            {section.content && (
                                <p className="text-sm leading-relaxed whitespace-pre-line text-foreground/90 sm:text-base">
                                    {localized(
                                        section,
                                        'content',
                                        section.content,
                                    )}
                                </p>
                            )}
                            {section.cta_label && section.cta_url && (
                                <Button asChild size="sm" className="gap-1.5">
                                    <a
                                        href={section.cta_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <ExternalLink className="size-3.5" />
                                        {localized(
                                            section,
                                            'cta_label',
                                            section.cta_label,
                                        )}
                                    </a>
                                </Button>
                            )}
                        </div>
                    )}

                    {section.layout_type === 'cards_grid' &&
                        section.cta_label &&
                        section.cta_url && (
                            <div className="mt-6">
                                <Button variant="outline" size="sm" asChild>
                                    <a
                                        href={section.cta_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gap-1.5"
                                    >
                                        <ExternalLink className="size-3.5" />
                                        {localized(
                                            section,
                                            'cta_label',
                                            section.cta_label,
                                        )}
                                    </a>
                                </Button>
                            </div>
                        )}
                </section>
            ))}

            {canEdit && (
                <div className="flex justify-center pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onAddSection}
                        className="gap-2 border-dashed border-primary/40 text-primary hover:bg-primary/10"
                    >
                        <Plus className="size-4" />
                        {t('addNewSection')}
                    </Button>
                </div>
            )}
        </div>
    );
}

type ContactSectionProps = {
    profile: PortfolioProfile;
    meta?: SectionMetaEntry;
    canEdit: boolean;
    onEditSectionMeta: () => void;
    onEditProfile: () => void;
    onOpenQr?: () => void;
};

export function ContactSection({
    profile,
    meta,
    canEdit,
    onEditSectionMeta,
    onEditProfile,
    onOpenQr,
}: ContactSectionProps) {
    const { t, tx } = useLanguage();
    const [copiedText, copy] = useClipboard();
    const form = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const isHidden = meta?.visible === false;
    if (isHidden && !canEdit) {
        return null;
    }

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        form.post(ContactMessageController.store.url(), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    const isEmailCopied = copiedText === profile.email;

    return (
        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <SectionHeader
                eyebrow={t('contactEyebrow')}
                title={tx(meta?.title || "Let's Build Together")}
                subtitle={tx(
                    meta?.subtitle ||
                        'Reach out for internships, collaborations, or software engineering opportunities.',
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
                            {t('editContactDetails')}
                        </Button>
                    ) : undefined
                }
            />

            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                <StaggerItem index={0} className="space-y-4">
                    <div className="flex items-center justify-between gap-4 border border-border/80 bg-card p-5 transition-colors hover:border-primary/45">
                        <a
                            href={`mailto:${profile.email}`}
                            className="flex min-w-0 items-center gap-4"
                        >
                            <div className="flex size-11 shrink-0 items-center justify-center bg-primary/10 text-primary">
                                <Mail className="size-5" />
                            </div>
                            <div className="min-w-0">
                                <p className="font-mono text-xs text-muted-foreground">
                                    {t('emailLabel')}
                                </p>
                                <p className="truncate font-medium text-foreground">
                                    {profile.email}
                                </p>
                            </div>
                        </a>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => void copy(profile.email)}
                            className="shrink-0 gap-1.5 font-mono text-xs"
                        >
                            {isEmailCopied ? (
                                <>
                                    <Check className="size-3.5 text-emerald-500" />
                                    {t('copied')}
                                </>
                            ) : (
                                <>
                                    <Copy className="size-3.5" />
                                    {t('copy')}
                                </>
                            )}
                        </Button>
                    </div>

                    {profile.phone && (
                        <a
                            href={`tel:${profile.phone}`}
                            className="flex items-center gap-4 border border-border/80 bg-card p-5 transition-colors hover:border-primary/45"
                        >
                            <div className="flex size-11 shrink-0 items-center justify-center bg-primary/10 text-primary">
                                <Phone className="size-5" />
                            </div>
                            <div>
                                <p className="font-mono text-xs text-muted-foreground">
                                    {t('phoneLabel')}
                                </p>
                                <p className="font-medium text-foreground">
                                    {profile.phone}
                                </p>
                            </div>
                        </a>
                    )}

                    {profile.location && (
                        <div className="flex items-center gap-4 border border-border/80 bg-card p-5">
                            <div className="flex size-11 shrink-0 items-center justify-center bg-primary/10 text-primary">
                                <MapPin className="size-5" />
                            </div>
                            <div>
                                <p className="font-mono text-xs text-muted-foreground">
                                    {t('locationLabel')}
                                </p>
                                <p className="text-sm font-medium text-foreground">
                                    {profile.location}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3 pt-1">
                        {profile.github_url && (
                            <Button variant="outline" asChild className="gap-2">
                                <a
                                    href={profile.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Github className="size-4" />
                                    GitHub
                                </a>
                            </Button>
                        )}
                        {profile.linkedin_url && (
                            <Button variant="outline" asChild className="gap-2">
                                <a
                                    href={profile.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Linkedin className="size-4" />
                                    LinkedIn
                                </a>
                            </Button>
                        )}
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => downloadProfileVcard(profile)}
                            className="gap-2 font-mono text-xs"
                        >
                            <Contact className="size-4 text-primary" />
                            {t('saveVcard')}
                        </Button>
                        {onOpenQr && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onOpenQr}
                                className="gap-2 font-mono text-xs"
                            >
                                <QrCode className="size-4 text-primary" />
                                {t('shareQrBtn')}
                            </Button>
                        )}
                    </div>
                </StaggerItem>

                <StaggerItem index={1}>
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4 border border-border/80 bg-card p-6"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="contact-name">
                                    {t('yourName')}
                                </Label>
                                <Input
                                    id="contact-name"
                                    value={form.data.name}
                                    onChange={(e) =>
                                        form.setData('name', e.target.value)
                                    }
                                    placeholder="Jane Doe"
                                    required
                                />
                                <InputError message={form.errors.name} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="contact-email">
                                    {t('yourEmail')}
                                </Label>
                                <Input
                                    id="contact-email"
                                    type="email"
                                    value={form.data.email}
                                    onChange={(e) =>
                                        form.setData('email', e.target.value)
                                    }
                                    placeholder="jane@company.com"
                                    required
                                />
                                <InputError message={form.errors.email} />
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="contact-subject">
                                {t('subjectOptional')}
                            </Label>
                            <Input
                                id="contact-subject"
                                value={form.data.subject}
                                onChange={(e) =>
                                    form.setData('subject', e.target.value)
                                }
                                placeholder={t('subjectPlaceholder')}
                            />
                            <InputError message={form.errors.subject} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="contact-message">
                                {t('messageLabel')}
                            </Label>
                            <textarea
                                id="contact-message"
                                rows={4}
                                value={form.data.message}
                                onChange={(e) =>
                                    form.setData('message', e.target.value)
                                }
                                placeholder={t('messagePlaceholder')}
                                required
                                className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                            />
                            <InputError message={form.errors.message} />
                        </div>

                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="w-full gap-2 sm:w-auto"
                        >
                            {form.processing ? (
                                <Spinner />
                            ) : (
                                <Send className="size-4" />
                            )}
                            {t('sendMessage')}
                        </Button>

                        {form.wasSuccessful && (
                            <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                                {t('messageDelivered')}
                            </p>
                        )}
                    </form>
                </StaggerItem>
            </div>
        </section>
    );
}
