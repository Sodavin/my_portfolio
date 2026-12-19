import { useEffect, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { Check, Mail, MailOpen, Trash2, Upload } from 'lucide-react';
import CertificateController from '@/actions/App/Http/Controllers/Portfolio/CertificateController';
import ContactMessageController from '@/actions/App/Http/Controllers/Portfolio/ContactMessageController';
import EducationController from '@/actions/App/Http/Controllers/Portfolio/EducationController';
import PortfolioProfileController from '@/actions/App/Http/Controllers/Portfolio/PortfolioProfileController';
import SkillController from '@/actions/App/Http/Controllers/Portfolio/SkillController';
import WorkExperienceController from '@/actions/App/Http/Controllers/Portfolio/WorkExperienceController';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { optimizeImageForUpload } from '@/lib/image-upload';
export function ConfirmDeleteModal({
    open,
    title,
    description,
    onClose,
    onConfirm,
}) {
    const [deleting, setDeleting] = useState(false);
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={deleting}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={deleting}
                        onClick={() => {
                            setDeleting(true);
                            onConfirm(() => setDeleting(false));
                        }}
                    >
                        {deleting && <Spinner className="mr-2" />}
                        Delete
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
export function SectionMetaModal({ sectionKey, profile, onClose }) {
    const currentMeta =
        (sectionKey ? profile.section_meta?.[sectionKey] : undefined) ?? {};
    const form = useForm({
        title: currentMeta.title ?? '',
        subtitle: currentMeta.subtitle ?? '',
        visible: currentMeta.visible ?? true,
    });
    useEffect(() => {
        if (sectionKey) {
            const meta = profile.section_meta?.[sectionKey] ?? {};
            form.setData({
                title: meta.title ?? '',
                subtitle: meta.subtitle ?? '',
                visible: meta.visible ?? true,
            });
            form.clearErrors();
        }
    }, [sectionKey, profile]);
    const handleSubmit = (event) => {
        event.preventDefault();
        if (!sectionKey) {
            return;
        }
        router.patch(
            PortfolioProfileController.update.url(),
            {
                section_meta: {
                    [sectionKey]: {
                        title: form.data.title,
                        subtitle: form.data.subtitle,
                        visible: form.data.visible,
                    },
                },
            },
            {
                preserveScroll: true,
                onSuccess: () => onClose(),
            },
        );
    };
    return (
        <Dialog
            open={Boolean(sectionKey)}
            onOpenChange={(next) => !next && onClose()}
        >
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="capitalize">
                        Edit {sectionKey} Section
                    </DialogTitle>
                    <DialogDescription>
                        Customize the heading, subtitle, or visitor visibility
                        for this section.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="section-meta-title">
                            Section Title
                        </Label>
                        <Input
                            id="section-meta-title"
                            value={form.data.title}
                            onChange={(e) =>
                                form.setData('title', e.target.value)
                            }
                            required
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="section-meta-subtitle">
                            Section Subtitle
                        </Label>
                        <Input
                            id="section-meta-subtitle"
                            value={form.data.subtitle}
                            onChange={(e) =>
                                form.setData('subtitle', e.target.value)
                            }
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="section-meta-visible"
                            checked={form.data.visible}
                            onCheckedChange={(checked) =>
                                form.setData('visible', Boolean(checked))
                            }
                        />
                        <Label htmlFor="section-meta-visible">
                            Visible to public visitors
                        </Label>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing && <Spinner className="mr-2" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
const SKILL_CATEGORIES = [
    'Programming',
    'Frontend',
    'Backend',
    'Database',
    'Networking & Cisco',
    'Server & Cloud Deploy',
    'Soft Skills',
];
export function SkillFormModal({ open, skill, onClose }) {
    const form = useForm({
        name: skill?.name ?? '',
        category: skill?.category ?? 'Programming',
        proficiency: skill?.proficiency ?? 85,
        sort_order: skill?.sort_order ?? 0,
        translations: {
            km: {
                name: skill?.translations?.km?.name ?? '',
            },
        },
    });
    useEffect(() => {
        if (open) {
            form.setData({
                name: skill?.name ?? '',
                category: skill?.category ?? 'Programming',
                proficiency: skill?.proficiency ?? 85,
                sort_order: skill?.sort_order ?? 0,
                translations: {
                    km: {
                        name: skill?.translations?.km?.name ?? '',
                    },
                },
            });
            form.clearErrors();
        }
    }, [open, skill]);
    const submit = (event) => {
        event.preventDefault();
        if (skill) {
            form.patch(SkillController.update.url(skill.id), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        } else {
            form.post(SkillController.store.url(), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        }
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {skill ? 'Edit Skill' : 'Add Skill'}
                    </DialogTitle>
                    <DialogDescription>
                        Manage technical or soft skills displayed on your
                        portfolio.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="skill-name">Skill Name</Label>
                        <Input
                            id="skill-name"
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                            placeholder="e.g. TypeScript, PostgreSQL"
                            required
                        />
                        <InputError message={form.errors.name} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="skill-category">Category</Label>
                        <Input
                            id="skill-category"
                            list="skill-category-suggestions"
                            value={form.data.category}
                            onChange={(e) =>
                                form.setData('category', e.target.value)
                            }
                            required
                        />
                        <datalist id="skill-category-suggestions">
                            {SKILL_CATEGORIES.map((category) => (
                                <option key={category} value={category} />
                            ))}
                        </datalist>
                        <InputError message={form.errors.category} />
                    </div>
                    <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="skill-proficiency">
                                Proficiency
                            </Label>
                            <span className="font-mono text-xs text-muted-foreground">
                                {form.data.proficiency}%
                            </span>
                        </div>
                        <input
                            id="skill-proficiency"
                            type="range"
                            min={10}
                            max={100}
                            value={form.data.proficiency}
                            onChange={(e) =>
                                form.setData(
                                    'proficiency',
                                    Number(e.target.value),
                                )
                            }
                            className="accent-primary"
                        />
                        <InputError message={form.errors.proficiency} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="skill-name-km">
                            Name (ខ្មែរ Optional)
                        </Label>
                        <Input
                            id="skill-name-km"
                            value={form.data.translations.km.name}
                            onChange={(e) =>
                                form.setData('translations', {
                                    km: { name: e.target.value },
                                })
                            }
                            placeholder="Optional Khmer label"
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing && <Spinner className="mr-2" />}
                            {skill ? 'Save Skill' : 'Add Skill'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function WorkExperienceFormModal({ open, experience, onClose }) {
    const form = useForm({
        role: experience?.role ?? '',
        company: experience?.company ?? '',
        employment_type: experience?.employment_type ?? '',
        location: experience?.location ?? '',
        period: experience?.period ?? '',
        description: experience?.description ?? '',
        sort_order: experience?.sort_order ?? 0,
        translations: {
            km: {
                role: experience?.translations?.km?.role ?? '',
                description: experience?.translations?.km?.description ?? '',
            },
        },
    });
    useEffect(() => {
        if (open) {
            form.setData({
                role: experience?.role ?? '',
                company: experience?.company ?? '',
                employment_type: experience?.employment_type ?? '',
                location: experience?.location ?? '',
                period: experience?.period ?? '',
                description: experience?.description ?? '',
                sort_order: experience?.sort_order ?? 0,
                translations: {
                    km: {
                        role: experience?.translations?.km?.role ?? '',
                        description:
                            experience?.translations?.km?.description ?? '',
                    },
                },
            });
            form.clearErrors();
        }
    }, [open, experience]);
    const submit = (event) => {
        event.preventDefault();
        if (experience) {
            form.patch(WorkExperienceController.update.url(experience.id), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        } else {
            form.post(WorkExperienceController.store.url(), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        }
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {experience
                            ? 'Edit Work Experience'
                            : 'Add Work Experience'}
                    </DialogTitle>
                    <DialogDescription>
                        Add an internship, part-time, or full-time engineering
                        role to your timeline.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="exp-role">Role / Position</Label>
                        <Input
                            id="exp-role"
                            value={form.data.role}
                            onChange={(e) =>
                                form.setData('role', e.target.value)
                            }
                            placeholder="e.g. Full-Stack Developer Intern"
                            required
                        />
                        <InputError message={form.errors.role} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="exp-company">
                                Company / Organization
                            </Label>
                            <Input
                                id="exp-company"
                                value={form.data.company}
                                onChange={(e) =>
                                    form.setData('company', e.target.value)
                                }
                                required
                            />
                            <InputError message={form.errors.company} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="exp-location">Location</Label>
                            <Input
                                id="exp-location"
                                value={form.data.location}
                                onChange={(e) =>
                                    form.setData('location', e.target.value)
                                }
                                placeholder="e.g. Phnom Penh"
                            />
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="exp-period">Period</Label>
                            <Input
                                id="exp-period"
                                value={form.data.period}
                                onChange={(e) =>
                                    form.setData('period', e.target.value)
                                }
                                placeholder="e.g. Jan 2027 - Present"
                                required
                            />
                            <InputError message={form.errors.period} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="exp-type">Employment Type</Label>
                            <Input
                                id="exp-type"
                                value={form.data.employment_type}
                                onChange={(e) =>
                                    form.setData(
                                        'employment_type',
                                        e.target.value,
                                    )
                                }
                                placeholder="e.g. Internship / Full-Time"
                            />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="exp-desc">
                            Responsibilities &amp; Impact
                        </Label>
                        <textarea
                            id="exp-desc"
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                    </div>
                    <div className="grid gap-4 border-t border-border/70 pt-3 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="exp-role-km">
                                Role (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="exp-role-km"
                                value={form.data.translations.km.role}
                                onChange={(e) =>
                                    form.setData('translations', {
                                        km: {
                                            ...form.data.translations.km,
                                            role: e.target.value,
                                        },
                                    })
                                }
                                placeholder="Optional Khmer role"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="exp-desc-km">
                                Description (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="exp-desc-km"
                                value={form.data.translations.km.description}
                                onChange={(e) =>
                                    form.setData('translations', {
                                        km: {
                                            ...form.data.translations.km,
                                            description: e.target.value,
                                        },
                                    })
                                }
                                placeholder="Optional Khmer description"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing && <Spinner className="mr-2" />}
                            {experience ? 'Save Changes' : 'Add Experience'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function EducationFormModal({ open, education, onClose }) {
    const form = useForm({
        degree: education?.degree ?? '',
        institution: education?.institution ?? '',
        location: education?.location ?? '',
        period: education?.period ?? '',
        grade: education?.grade ?? '',
        description: education?.description ?? '',
        sort_order: education?.sort_order ?? 0,
        translations: {
            km: {
                degree: education?.translations?.km?.degree ?? '',
                description: education?.translations?.km?.description ?? '',
            },
        },
    });
    useEffect(() => {
        if (open) {
            form.setData({
                degree: education?.degree ?? '',
                institution: education?.institution ?? '',
                location: education?.location ?? '',
                period: education?.period ?? '',
                grade: education?.grade ?? '',
                description: education?.description ?? '',
                sort_order: education?.sort_order ?? 0,
                translations: {
                    km: {
                        degree: education?.translations?.km?.degree ?? '',
                        description:
                            education?.translations?.km?.description ?? '',
                    },
                },
            });
            form.clearErrors();
        }
    }, [open, education]);
    const submit = (event) => {
        event.preventDefault();
        if (education) {
            form.patch(EducationController.update.url(education.id), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        } else {
            form.post(EducationController.store.url(), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
        }
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {education ? 'Edit Education' : 'Add Education'}
                    </DialogTitle>
                    <DialogDescription>
                        Update your academic timeline and achievements.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="edu-degree">Degree / Program</Label>
                        <Input
                            id="edu-degree"
                            value={form.data.degree}
                            onChange={(e) =>
                                form.setData('degree', e.target.value)
                            }
                            required
                        />
                        <InputError message={form.errors.degree} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="edu-institution">Institution</Label>
                            <Input
                                id="edu-institution"
                                value={form.data.institution}
                                onChange={(e) =>
                                    form.setData('institution', e.target.value)
                                }
                                required
                            />
                            <InputError message={form.errors.institution} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edu-location">Location</Label>
                            <Input
                                id="edu-location"
                                value={form.data.location}
                                onChange={(e) =>
                                    form.setData('location', e.target.value)
                                }
                            />
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="edu-period">Period</Label>
                            <Input
                                id="edu-period"
                                value={form.data.period}
                                onChange={(e) =>
                                    form.setData('period', e.target.value)
                                }
                                placeholder="e.g. Dec 2024 - Present"
                                required
                            />
                            <InputError message={form.errors.period} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edu-grade">Grade / Highlight</Label>
                            <Input
                                id="edu-grade"
                                value={form.data.grade}
                                onChange={(e) =>
                                    form.setData('grade', e.target.value)
                                }
                                placeholder="e.g. IELTS 6.5"
                            />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="edu-desc">Description</Label>
                        <textarea
                            id="edu-desc"
                            rows={3}
                            value={form.data.description}
                            onChange={(e) =>
                                form.setData('description', e.target.value)
                            }
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                    </div>
                    <div className="grid gap-4 border-t border-border/70 pt-3 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="edu-degree-km">
                                Degree (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="edu-degree-km"
                                value={form.data.translations.km.degree}
                                onChange={(e) =>
                                    form.setData('translations', {
                                        km: {
                                            ...form.data.translations.km,
                                            degree: e.target.value,
                                        },
                                    })
                                }
                                placeholder="Optional Khmer degree"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="edu-desc-km">
                                Description (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="edu-desc-km"
                                value={form.data.translations.km.description}
                                onChange={(e) =>
                                    form.setData('translations', {
                                        km: {
                                            ...form.data.translations.km,
                                            description: e.target.value,
                                        },
                                    })
                                }
                                placeholder="Optional Khmer description"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={form.processing}>
                            {form.processing && <Spinner className="mr-2" />}
                            {education ? 'Save Changes' : 'Add Education'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function CertificateFormModal({ open, certificate, onClose }) {
    const [title, setTitle] = useState(certificate?.title ?? '');
    const [issuer, setIssuer] = useState(certificate?.issuer ?? '');
    const [issuedDate, setIssuedDate] = useState(
        certificate?.issued_date ?? '',
    );
    const [credentialSummary, setCredentialSummary] = useState(
        certificate?.credential_summary ?? '',
    );
    const [credentialUrl, setCredentialUrl] = useState(
        certificate?.credential_url ?? '',
    );
    const [imageUrl, setImageUrl] = useState(certificate?.image_url ?? '');
    const [imageFile, setImageFile] = useState(null);
    const [kmTitle, setKmTitle] = useState(
        certificate?.translations?.km?.title ?? '',
    );
    const [kmSummary, setKmSummary] = useState(
        certificate?.translations?.km?.credential_summary ?? '',
    );
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    useEffect(() => {
        if (open) {
            setTitle(certificate?.title ?? '');
            setIssuer(certificate?.issuer ?? '');
            setIssuedDate(certificate?.issued_date ?? '');
            setCredentialSummary(certificate?.credential_summary ?? '');
            setCredentialUrl(certificate?.credential_url ?? '');
            setImageUrl(certificate?.image_url ?? '');
            setImageFile(null);
            setKmTitle(certificate?.translations?.km?.title ?? '');
            setKmSummary(
                certificate?.translations?.km?.credential_summary ?? '',
            );
            setErrors({});
        }
    }, [open, certificate]);
    const submit = (event) => {
        event.preventDefault();
        setProcessing(true);
        const payload = {
            title,
            issuer,
            issued_date: issuedDate,
            credential_summary: credentialSummary,
            credential_url: credentialUrl,
            image_url: imageUrl,
            translations: {
                km: {
                    title: kmTitle,
                    credential_summary: kmSummary,
                },
            },
        };
        if (imageFile) {
            payload.image_file = imageFile;
        }
        const url = certificate
            ? CertificateController.update.url(certificate.id)
            : CertificateController.store.url();
        if (certificate) {
            payload._method = 'patch';
        }
        router.post(url, payload, {
            forceFormData: true,
            preserveScroll: true,
            onError: (err) => setErrors(err),
            onSuccess: () => onClose(),
            onFinish: () => setProcessing(false),
        });
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {certificate ? 'Edit Certificate' : 'Add Certificate'}
                    </DialogTitle>
                    <DialogDescription>
                        Add credentials, test scores, or badges with optional
                        image upload.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="cert-title">Title</Label>
                        <Input
                            id="cert-title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        <InputError message={errors.title} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="cert-issuer">Issuer</Label>
                            <Input
                                id="cert-issuer"
                                value={issuer}
                                onChange={(e) => setIssuer(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="cert-date">Issued Date</Label>
                            <Input
                                id="cert-date"
                                value={issuedDate}
                                onChange={(e) => setIssuedDate(e.target.value)}
                                placeholder="e.g. Dec 2022"
                            />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="cert-summary">Summary</Label>
                        <textarea
                            id="cert-summary"
                            rows={2}
                            value={credentialSummary}
                            onChange={(e) =>
                                setCredentialSummary(e.target.value)
                            }
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="cert-url">Credential Link</Label>
                            <Input
                                id="cert-url"
                                type="url"
                                value={credentialUrl}
                                onChange={(e) =>
                                    setCredentialUrl(e.target.value)
                                }
                                placeholder="https://..."
                            />
                            <InputError message={errors.credential_url} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="cert-image-file">
                                Upload Picture
                            </Label>
                            <label
                                htmlFor="cert-image-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {imageFile
                                        ? imageFile.name
                                        : 'Choose image (max 2MB)'}
                                </span>
                            </label>
                            <input
                                id="cert-image-file"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                    const picked = e.target.files?.[0] ?? null;
                                    setImageFile(
                                        picked
                                            ? await optimizeImageForUpload(
                                                  picked,
                                              )
                                            : null,
                                    );
                                }}
                            />
                            <InputError message={errors.image_file} />
                        </div>
                    </div>
                    <div className="grid gap-4 border-t border-border/70 pt-3 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="cert-title-km">
                                Title (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="cert-title-km"
                                value={kmTitle}
                                onChange={(e) => setKmTitle(e.target.value)}
                                placeholder="Optional Khmer title"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="cert-summary-km">
                                Summary (ខ្មែរ Optional)
                            </Label>
                            <Input
                                id="cert-summary-km"
                                value={kmSummary}
                                onChange={(e) => setKmSummary(e.target.value)}
                                placeholder="Optional Khmer summary"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner className="mr-2" />}
                            {certificate
                                ? 'Save Certificate'
                                : 'Add Certificate'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function MessagesInboxModal({ open, messages, onClose }) {
    const [busyId, setBusyId] = useState(null);
    const handleToggleRead = (msg) => {
        setBusyId(msg.id);
        router.patch(
            ContactMessageController.toggleRead.url(msg.id),
            {},
            {
                preserveScroll: true,
                onFinish: () => setBusyId(null),
            },
        );
    };
    const handleDelete = (msg) => {
        setBusyId(msg.id);
        router.delete(ContactMessageController.destroy.url(msg.id), {
            preserveScroll: true,
            onFinish: () => setBusyId(null),
        });
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Visitor Messages Inbox</DialogTitle>
                    <DialogDescription>
                        Messages submitted through your portfolio contact form.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                    {messages.length === 0 ? (
                        <div className="border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                            No messages yet.
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div
                                key={msg.id}
                                className="space-y-2 border border-border/80 bg-muted/20 p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-foreground">
                                            {msg.name}
                                        </span>
                                        <span className="font-mono text-xs text-muted-foreground">
                                            &lt;{msg.email}&gt;
                                        </span>
                                        {!msg.is_read && (
                                            <Badge className="bg-primary text-[10px] text-primary-foreground">
                                                New
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            disabled={busyId === msg.id}
                                            onClick={() =>
                                                handleToggleRead(msg)
                                            }
                                            className="h-7 gap-1 px-2 text-xs"
                                        >
                                            {busyId === msg.id ? (
                                                <Spinner className="size-3" />
                                            ) : msg.is_read ? (
                                                <Mail className="size-3.5" />
                                            ) : (
                                                <MailOpen className="size-3.5" />
                                            )}
                                            {msg.is_read
                                                ? 'Mark Unread'
                                                : 'Mark Read'}
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            disabled={busyId === msg.id}
                                            onClick={() => handleDelete(msg)}
                                            className="h-7 px-2 text-destructive hover:text-destructive"
                                            aria-label="Delete message"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                </div>
                                {msg.subject && (
                                    <p className="text-xs font-medium text-primary">
                                        Subject: {msg.subject}
                                    </p>
                                )}
                                <p className="text-sm whitespace-pre-line text-foreground/90">
                                    {msg.message}
                                </p>
                            </div>
                        ))
                    )}
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose}>
                        <Check className="mr-1.5 size-4" />
                        Done
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
