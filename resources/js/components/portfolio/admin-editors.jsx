import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { Languages, Plus, Trash2, Upload } from 'lucide-react';
import PortfolioProfileController from '@/actions/App/Http/Controllers/Portfolio/PortfolioProfileController';
import PortfolioSectionController from '@/actions/App/Http/Controllers/Portfolio/PortfolioSectionController';
import ProjectController from '@/actions/App/Http/Controllers/Portfolio/ProjectController';
import InputError from '@/components/input-error';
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
export function ProfileEditorModal({ open, profile, onClose }) {
    const [fullName, setFullName] = useState(profile.full_name);
    const [handle, setHandle] = useState(profile.handle);
    const [headline, setHeadline] = useState(profile.headline);
    const [availabilityBadge, setAvailabilityBadge] = useState(
        profile.availability_badge ?? '',
    );
    const [bio, setBio] = useState(profile.bio);
    const [aboutHeading, setAboutHeading] = useState(
        profile.about_heading ?? '',
    );
    const [aboutText, setAboutText] = useState(profile.about_text ?? '');
    const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url ?? '');
    const [avatarFile, setAvatarFile] = useState(null);
    const [aboutImageUrl, setAboutImageUrl] = useState(
        profile.about_image_url ?? '',
    );
    const [aboutImageFile, setAboutImageFile] = useState(null);
    const [cvUrl, setCvUrl] = useState(profile.cv_url ?? '');
    const [cvFile, setCvFile] = useState(null);
    const [email, setEmail] = useState(profile.email);
    const [phone, setPhone] = useState(profile.phone ?? '');
    const [location, setLocation] = useState(profile.location ?? '');
    const [birthDate, setBirthDate] = useState(profile.birth_date ?? '');
    const [githubUrl, setGithubUrl] = useState(profile.github_url ?? '');
    const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedin_url ?? '');
    const [highlights, setHighlights] = useState(
        profile.about_highlights ?? [],
    );
    const [showKhmer, setShowKhmer] = useState(false);
    const [kmHeadline, setKmHeadline] = useState(
        profile.translations?.km?.headline ?? '',
    );
    const [kmBadge, setKmBadge] = useState(
        profile.translations?.km?.availability_badge ?? '',
    );
    const [kmBio, setKmBio] = useState(profile.translations?.km?.bio ?? '');
    const [kmAboutHeading, setKmAboutHeading] = useState(
        profile.translations?.km?.about_heading ?? '',
    );
    const [kmAboutText, setKmAboutText] = useState(
        profile.translations?.km?.about_text ?? '',
    );
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    useEffect(() => {
        if (open) {
            setFullName(profile.full_name);
            setHandle(profile.handle);
            setHeadline(profile.headline);
            setAvailabilityBadge(profile.availability_badge ?? '');
            setBio(profile.bio);
            setAboutHeading(profile.about_heading ?? '');
            setAboutText(profile.about_text ?? '');
            setAvatarUrl(profile.avatar_url ?? '');
            setAvatarFile(null);
            setAboutImageUrl(profile.about_image_url ?? '');
            setAboutImageFile(null);
            setCvUrl(profile.cv_url ?? '');
            setCvFile(null);
            setEmail(profile.email);
            setPhone(profile.phone ?? '');
            setLocation(profile.location ?? '');
            setBirthDate(profile.birth_date ?? '');
            setGithubUrl(profile.github_url ?? '');
            setLinkedinUrl(profile.linkedin_url ?? '');
            setHighlights(profile.about_highlights ?? []);
            setKmHeadline(profile.translations?.km?.headline ?? '');
            setKmBadge(profile.translations?.km?.availability_badge ?? '');
            setKmBio(profile.translations?.km?.bio ?? '');
            setKmAboutHeading(profile.translations?.km?.about_heading ?? '');
            setKmAboutText(profile.translations?.km?.about_text ?? '');
            setErrors({});
        }
    }, [open, profile]);
    const handleSubmit = (event) => {
        event.preventDefault();
        setProcessing(true);
        const payload = {
            _method: 'patch',
            full_name: fullName,
            handle,
            headline,
            availability_badge: availabilityBadge,
            bio,
            about_heading: aboutHeading,
            about_text: aboutText,
            avatar_url: avatarUrl,
            about_image_url: aboutImageUrl,
            cv_url: cvUrl,
            email,
            phone,
            location,
            birth_date: birthDate,
            github_url: githubUrl,
            linkedin_url: linkedinUrl,
            about_highlights: highlights.filter(
                (item) => item.label.trim() !== '' && item.value.trim() !== '',
            ),
            translations: {
                km: {
                    headline: kmHeadline,
                    availability_badge: kmBadge,
                    bio: kmBio,
                    about_heading: kmAboutHeading,
                    about_text: kmAboutText,
                },
            },
        };
        if (avatarFile) {
            payload.avatar_file = avatarFile;
        }
        if (aboutImageFile) {
            payload.about_image_file = aboutImageFile;
        }
        if (cvFile) {
            payload.cv_file = cvFile;
        }
        router.post(PortfolioProfileController.update.url(), payload, {
            forceFormData: true,
            preserveScroll: true,
            onError: (err) => setErrors(err),
            onSuccess: () => onClose(),
            onFinish: () => setProcessing(false),
        });
    };
    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>
                        Edit Profile, Hero, About &amp; Contact
                    </DialogTitle>
                    <DialogDescription>
                        Update personal details, photos, CV PDF, social links,
                        and optional Khmer translations.
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit}
                    className="flex-1 space-y-5 overflow-y-auto pr-1"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="prof-fullname">Full Name</Label>
                            <Input
                                id="prof-fullname"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                            <InputError message={errors.full_name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-handle">Brand / Handle</Label>
                            <Input
                                id="prof-handle"
                                value={handle}
                                onChange={(e) => setHandle(e.target.value)}
                                required
                            />
                            <InputError message={errors.handle} />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="prof-headline">Headline</Label>
                            <Input
                                id="prof-headline"
                                value={headline}
                                onChange={(e) => setHeadline(e.target.value)}
                                required
                            />
                            <InputError message={errors.headline} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-badge">
                                Availability Badge
                            </Label>
                            <Input
                                id="prof-badge"
                                value={availabilityBadge}
                                onChange={(e) =>
                                    setAvailabilityBadge(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="prof-bio">Hero Bio</Label>
                        <textarea
                            id="prof-bio"
                            rows={3}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            required
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                        <InputError message={errors.bio} />
                    </div>

                    <div className="grid gap-4 border border-border/70 bg-muted/20 p-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="prof-avatar-url">
                                Profile Photo URL
                            </Label>
                            <Input
                                id="prof-avatar-url"
                                value={avatarUrl}
                                onChange={(e) => setAvatarUrl(e.target.value)}
                            />
                            <label
                                htmlFor="prof-avatar-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {avatarFile
                                        ? avatarFile.name
                                        : 'Or upload profile photo'}
                                </span>
                            </label>
                            <input
                                id="prof-avatar-file"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                    const picked = e.target.files?.[0] ?? null;
                                    setAvatarFile(
                                        picked
                                            ? await optimizeImageForUpload(
                                                  picked,
                                              )
                                            : null,
                                    );
                                }}
                            />
                            <InputError message={errors.avatar_file} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="prof-about-img-url">
                                About Photo URL
                            </Label>
                            <Input
                                id="prof-about-img-url"
                                value={aboutImageUrl}
                                onChange={(e) =>
                                    setAboutImageUrl(e.target.value)
                                }
                            />
                            <label
                                htmlFor="prof-about-img-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {aboutImageFile
                                        ? aboutImageFile.name
                                        : 'Or upload about picture'}
                                </span>
                            </label>
                            <input
                                id="prof-about-img-file"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                    const picked = e.target.files?.[0] ?? null;
                                    setAboutImageFile(
                                        picked
                                            ? await optimizeImageForUpload(
                                                  picked,
                                              )
                                            : null,
                                    );
                                }}
                            />
                            <InputError message={errors.about_image_file} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="prof-about-heading">
                            About Heading
                        </Label>
                        <Input
                            id="prof-about-heading"
                            value={aboutHeading}
                            onChange={(e) => setAboutHeading(e.target.value)}
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="prof-about-text">About Details</Label>
                        <textarea
                            id="prof-about-text"
                            rows={3}
                            value={aboutText}
                            onChange={(e) => setAboutText(e.target.value)}
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                    </div>

                    {/* Optional Bilingual Khmer Fields */}
                    <div className="border border-border/70 bg-muted/20 p-3">
                        <button
                            type="button"
                            onClick={() => setShowKhmer((v) => !v)}
                            className="flex w-full items-center justify-between font-mono text-xs font-medium text-primary"
                        >
                            <span className="flex items-center gap-1.5">
                                <Languages className="size-3.5" />
                                Khmer (ខ្មែរ) Translations (Optional)
                            </span>
                            <span>{showKhmer ? 'Hide' : 'Show'}</span>
                        </button>
                        {showKhmer && (
                            <div className="mt-3 space-y-3 border-t border-border/60 pt-3">
                                <div className="grid gap-2">
                                    <Label>Headline (ខ្មែរ)</Label>
                                    <Input
                                        value={kmHeadline}
                                        onChange={(e) =>
                                            setKmHeadline(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Availability Badge (ខ្មែរ)</Label>
                                    <Input
                                        value={kmBadge}
                                        onChange={(e) =>
                                            setKmBadge(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Hero Bio (ខ្មែរ)</Label>
                                    <textarea
                                        rows={2}
                                        value={kmBio}
                                        onChange={(e) =>
                                            setKmBio(e.target.value)
                                        }
                                        className="w-full border border-input bg-background px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label>About Heading (ខ្មែរ)</Label>
                                    <Input
                                        value={kmAboutHeading}
                                        onChange={(e) =>
                                            setKmAboutHeading(e.target.value)
                                        }
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label>About Details (ខ្មែរ)</Label>
                                    <textarea
                                        rows={2}
                                        value={kmAboutText}
                                        onChange={(e) =>
                                            setKmAboutText(e.target.value)
                                        }
                                        className="w-full border border-input bg-background px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label>Key Highlight Stats</Label>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                    setHighlights((prev) => [
                                        ...prev,
                                        { label: '', value: '' },
                                    ])
                                }
                            >
                                <Plus className="mr-1 size-3.5" />
                                Add Stat
                            </Button>
                        </div>
                        <div className="space-y-2">
                            {highlights.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-2"
                                >
                                    <Input
                                        placeholder="Label (e.g. Projects)"
                                        value={item.label}
                                        onChange={(e) =>
                                            setHighlights((prev) =>
                                                prev.map((row, i) =>
                                                    i === idx
                                                        ? {
                                                              ...row,
                                                              label: e.target
                                                                  .value,
                                                          }
                                                        : row,
                                                ),
                                            )
                                        }
                                    />
                                    <Input
                                        placeholder="Value (e.g. 10+)"
                                        value={item.value}
                                        onChange={(e) =>
                                            setHighlights((prev) =>
                                                prev.map((row, i) =>
                                                    i === idx
                                                        ? {
                                                              ...row,
                                                              value: e.target
                                                                  .value,
                                                          }
                                                        : row,
                                                ),
                                            )
                                        }
                                    />
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            setHighlights((prev) =>
                                                prev.filter(
                                                    (_, i) => i !== idx,
                                                ),
                                            )
                                        }
                                        aria-label="Remove highlight"
                                    >
                                        <Trash2 className="size-4 text-destructive" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="prof-email">Contact Email</Label>
                            <Input
                                id="prof-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <InputError message={errors.email} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-phone">Phone</Label>
                            <Input
                                id="prof-phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-location">Location</Label>
                            <Input
                                id="prof-location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-birth">Date of Birth</Label>
                            <Input
                                id="prof-birth"
                                value={birthDate}
                                onChange={(e) => setBirthDate(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-github">GitHub URL</Label>
                            <Input
                                id="prof-github"
                                type="url"
                                value={githubUrl}
                                onChange={(e) => setGithubUrl(e.target.value)}
                            />
                            <InputError message={errors.github_url} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="prof-linkedin">LinkedIn URL</Label>
                            <Input
                                id="prof-linkedin"
                                type="url"
                                value={linkedinUrl}
                                onChange={(e) => setLinkedinUrl(e.target.value)}
                            />
                            <InputError message={errors.linkedin_url} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="prof-cv-url">
                            CV / Resume Link or PDF
                        </Label>
                        <div className="grid gap-2 sm:grid-cols-2">
                            <Input
                                id="prof-cv-url"
                                value={cvUrl}
                                onChange={(e) => setCvUrl(e.target.value)}
                                placeholder="/cv/Preap_Sodavin_CV.pdf"
                            />
                            <label
                                htmlFor="prof-cv-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {cvFile ? cvFile.name : 'Upload new CV PDF'}
                                </span>
                            </label>
                            <input
                                id="prof-cv-file"
                                type="file"
                                accept="application/pdf"
                                className="hidden"
                                onChange={(e) =>
                                    setCvFile(e.target.files?.[0] ?? null)
                                }
                            />
                        </div>
                        <InputError message={errors.cv_file} />
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner className="mr-2" />}
                            Save Profile
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function ProjectFormModal({ open, project, onClose }) {
    const [title, setTitle] = useState(project?.title ?? '');
    const [category, setCategory] = useState(project?.category ?? 'Full-Stack');
    const [summary, setSummary] = useState(project?.summary ?? '');
    const [description, setDescription] = useState(project?.description ?? '');
    const [techInput, setTechInput] = useState(
        project?.tech_stack.join(', ') ?? 'React, TypeScript',
    );
    const [liveUrl, setLiveUrl] = useState(project?.live_url ?? '');
    const [repoUrl, setRepoUrl] = useState(project?.repo_url ?? '');
    const [imageUrl, setImageUrl] = useState(project?.image_url ?? '');
    const [imageFile, setImageFile] = useState(null);
    const [problem, setProblem] = useState(project?.case_study?.problem ?? '');
    const [solution, setSolution] = useState(
        project?.case_study?.solution ?? '',
    );
    const [outcome, setOutcome] = useState(project?.case_study?.outcome ?? '');
    const [galleryUrls, setGalleryUrls] = useState(
        project?.case_study?.gallery ?? [],
    );
    const [galleryFiles, setGalleryFiles] = useState([]);
    const [showKhmer, setShowKhmer] = useState(false);
    const [kmTitle, setKmTitle] = useState(
        project?.translations?.km?.title ?? '',
    );
    const [kmSummary, setKmSummary] = useState(
        project?.translations?.km?.summary ?? '',
    );
    const [kmDescription, setKmDescription] = useState(
        project?.translations?.km?.description ?? '',
    );
    const [isFeatured, setIsFeatured] = useState(project?.is_featured ?? false);
    const [isVisible, setIsVisible] = useState(project?.is_visible ?? true);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    useEffect(() => {
        if (open) {
            setTitle(project?.title ?? '');
            setCategory(project?.category ?? 'Full-Stack');
            setSummary(project?.summary ?? '');
            setDescription(project?.description ?? '');
            setTechInput(project?.tech_stack.join(', ') ?? 'React, TypeScript');
            setLiveUrl(project?.live_url ?? '');
            setRepoUrl(project?.repo_url ?? '');
            setImageUrl(project?.image_url ?? '');
            setImageFile(null);
            setProblem(project?.case_study?.problem ?? '');
            setSolution(project?.case_study?.solution ?? '');
            setOutcome(project?.case_study?.outcome ?? '');
            setGalleryUrls(project?.case_study?.gallery ?? []);
            setGalleryFiles([]);
            setKmTitle(project?.translations?.km?.title ?? '');
            setKmSummary(project?.translations?.km?.summary ?? '');
            setKmDescription(project?.translations?.km?.description ?? '');
            setIsFeatured(project?.is_featured ?? false);
            setIsVisible(project?.is_visible ?? true);
            setErrors({});
        }
    }, [open, project]);
    const handleSubmit = (event) => {
        event.preventDefault();
        setProcessing(true);
        const techStack = techInput
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);
        const payload = {
            title,
            category,
            summary,
            description,
            tech_stack: techStack.length > 0 ? techStack : ['Web'],
            live_url: liveUrl,
            repo_url: repoUrl,
            image_url: imageUrl,
            case_study: {
                problem,
                solution,
                outcome,
                gallery: galleryUrls.filter((u) => u.trim() !== ''),
            },
            translations: {
                km: {
                    title: kmTitle,
                    summary: kmSummary,
                    description: kmDescription,
                },
            },
            is_featured: isFeatured ? 1 : 0,
            is_visible: isVisible ? 1 : 0,
        };
        if (imageFile) {
            payload.image_file = imageFile;
        }
        if (galleryFiles.length > 0) {
            payload.gallery_files = galleryFiles;
        }
        const url = project
            ? ProjectController.update.url(project.id)
            : ProjectController.store.url();
        if (project) {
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
            <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>
                        {project ? 'Edit Project' : 'Add New Project'}
                    </DialogTitle>
                    <DialogDescription>
                        Attach live deploy URL, GitHub repo, case study, gallery
                        screenshots, and Khmer translations.
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit}
                    className="flex-1 space-y-4 overflow-y-auto pr-1"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="proj-title">Project Title</Label>
                            <Input
                                id="proj-title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                            <InputError message={errors.title} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="proj-category">Category</Label>
                            <Input
                                id="proj-category"
                                list="proj-categories"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                            />
                            <datalist id="proj-categories">
                                <option value="Full-Stack" />
                                <option value="Frontend" />
                                <option value="Networking" />
                                <option value="Backend & Desktop" />
                                <option value="Algorithms" />
                            </datalist>
                            <InputError message={errors.category} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="proj-summary">Card Summary</Label>
                        <Input
                            id="proj-summary"
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            required
                        />
                        <InputError message={errors.summary} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="proj-desc">Full Description</Label>
                        <textarea
                            id="proj-desc"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                        <InputError message={errors.description} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="proj-tech">
                            Tech Stack (comma separated)
                        </Label>
                        <Input
                            id="proj-tech"
                            value={techInput}
                            onChange={(e) => setTechInput(e.target.value)}
                            placeholder="React, Django, PostgreSQL, Vercel"
                            required
                        />
                        <InputError message={errors.tech_stack} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="proj-live">Live Deploy URL</Label>
                            <Input
                                id="proj-live"
                                type="url"
                                value={liveUrl}
                                onChange={(e) => setLiveUrl(e.target.value)}
                                placeholder="https://your-app.vercel.app"
                            />
                            <InputError message={errors.live_url} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="proj-repo">GitHub Repo URL</Label>
                            <Input
                                id="proj-repo"
                                type="url"
                                value={repoUrl}
                                onChange={(e) => setRepoUrl(e.target.value)}
                                placeholder="https://github.com/Sodavin/..."
                            />
                            <InputError message={errors.repo_url} />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="proj-image-url">
                                Cover Preview URL
                            </Label>
                            <Input
                                id="proj-image-url"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://... or /images/..."
                            />
                            <InputError message={errors.image_url} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="proj-image-file">
                                Or Upload Cover
                            </Label>
                            <label
                                htmlFor="proj-image-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {imageFile
                                        ? imageFile.name
                                        : 'Choose cover (auto-optimized)'}
                                </span>
                            </label>
                            <input
                                id="proj-image-file"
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

                    {/* Case Study & Multi-Image Gallery */}
                    <div className="space-y-3 border border-border/70 bg-muted/20 p-4">
                        <p className="font-mono text-xs font-semibold text-foreground uppercase">
                            Case Study &amp; Screenshot Gallery (Optional)
                        </p>
                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="grid gap-1.5">
                                <Label className="text-xs">Problem</Label>
                                <textarea
                                    rows={2}
                                    value={problem}
                                    onChange={(e) => setProblem(e.target.value)}
                                    className="w-full border border-input bg-background px-2.5 py-1.5 text-xs"
                                />
                            </div>
                            <div className="grid gap-1.5">
                                <Label className="text-xs">Solution</Label>
                                <textarea
                                    rows={2}
                                    value={solution}
                                    onChange={(e) =>
                                        setSolution(e.target.value)
                                    }
                                    className="w-full border border-input bg-background px-2.5 py-1.5 text-xs"
                                />
                            </div>
                            <div className="grid gap-1.5">
                                <Label className="text-xs">Outcome</Label>
                                <textarea
                                    rows={2}
                                    value={outcome}
                                    onChange={(e) => setOutcome(e.target.value)}
                                    className="w-full border border-input bg-background px-2.5 py-1.5 text-xs"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Label className="text-xs">
                                    Gallery Screenshots ({galleryUrls.length}{' '}
                                    saved
                                    {galleryFiles.length > 0
                                        ? ` + ${galleryFiles.length} new`
                                        : ''}
                                    )
                                </Label>
                                <label
                                    htmlFor="proj-gallery-files"
                                    className="flex cursor-pointer items-center gap-1.5 border border-dashed border-input bg-background px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                                >
                                    <Upload className="size-3" />
                                    Upload Gallery Images
                                </label>
                                <input
                                    id="proj-gallery-files"
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={async (e) => {
                                        const picked = Array.from(
                                            e.target.files ?? [],
                                        );
                                        const optimized = await Promise.all(
                                            picked.map((f) =>
                                                optimizeImageForUpload(f),
                                            ),
                                        );
                                        setGalleryFiles(optimized);
                                    }}
                                />
                            </div>
                            <InputError message={errors.gallery_files} />
                            {galleryUrls.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {galleryUrls.map((urlItem, idx) => (
                                        <div
                                            key={`${urlItem}-${idx}`}
                                            className="flex items-center gap-1 border border-border bg-background px-2 py-1 text-[11px]"
                                        >
                                            <span className="max-w-[140px] truncate">
                                                Screenshot #{idx + 1}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setGalleryUrls((prev) =>
                                                        prev.filter(
                                                            (_, i) => i !== idx,
                                                        ),
                                                    )
                                                }
                                                className="text-destructive"
                                                aria-label="Remove screenshot"
                                            >
                                                <Trash2 className="size-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Khmer Translation Overrides */}
                    <div className="border border-border/70 bg-muted/20 p-3">
                        <button
                            type="button"
                            onClick={() => setShowKhmer((v) => !v)}
                            className="flex w-full items-center justify-between font-mono text-xs font-medium text-primary"
                        >
                            <span className="flex items-center gap-1.5">
                                <Languages className="size-3.5" />
                                Khmer (ខ្មែរ) Translations (Optional)
                            </span>
                            <span>{showKhmer ? 'Hide' : 'Show'}</span>
                        </button>
                        {showKhmer && (
                            <div className="mt-3 space-y-2.5 border-t border-border/60 pt-3">
                                <Input
                                    placeholder="Project Title (ខ្មែរ)"
                                    value={kmTitle}
                                    onChange={(e) => setKmTitle(e.target.value)}
                                />
                                <Input
                                    placeholder="Summary (ខ្មែរ)"
                                    value={kmSummary}
                                    onChange={(e) =>
                                        setKmSummary(e.target.value)
                                    }
                                />
                                <textarea
                                    rows={2}
                                    placeholder="Description (ខ្មែរ)"
                                    value={kmDescription}
                                    onChange={(e) =>
                                        setKmDescription(e.target.value)
                                    }
                                    className="w-full border border-input bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-6 pt-1">
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={isFeatured}
                                onCheckedChange={(checked) =>
                                    setIsFeatured(Boolean(checked))
                                }
                            />
                            Featured project
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={isVisible}
                                onCheckedChange={(checked) =>
                                    setIsVisible(Boolean(checked))
                                }
                            />
                            Visible to public
                        </label>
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
                            {project ? 'Save Project' : 'Create Project'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
export function CustomSectionModal({ open, section, onClose }) {
    const [title, setTitle] = useState(section?.title ?? '');
    const [subtitle, setSubtitle] = useState(section?.subtitle ?? '');
    const [badge, setBadge] = useState(section?.badge ?? 'SECTION');
    const [layoutType, setLayoutType] = useState(
        section?.layout_type ?? 'text_image',
    );
    const [content, setContent] = useState(section?.content ?? '');
    const [imageUrl, setImageUrl] = useState(section?.image_url ?? '');
    const [imageFile, setImageFile] = useState(null);
    const [ctaLabel, setCtaLabel] = useState(section?.cta_label ?? '');
    const [ctaUrl, setCtaUrl] = useState(section?.cta_url ?? '');
    const [isVisible, setIsVisible] = useState(section?.is_visible ?? true);
    const [sortOrder, setSortOrder] = useState(section?.sort_order ?? 0);
    const [items, setItems] = useState(section?.items ?? []);
    const [showKhmer, setShowKhmer] = useState(false);
    const [kmTitle, setKmTitle] = useState(
        section?.translations?.km?.title ?? '',
    );
    const [kmSubtitle, setKmSubtitle] = useState(
        section?.translations?.km?.subtitle ?? '',
    );
    const [kmContent, setKmContent] = useState(
        section?.translations?.km?.content ?? '',
    );
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors] = useState({});
    useEffect(() => {
        if (open) {
            setTitle(section?.title ?? '');
            setSubtitle(section?.subtitle ?? '');
            setBadge(section?.badge ?? 'SECTION');
            setLayoutType(section?.layout_type ?? 'text_image');
            setContent(section?.content ?? '');
            setImageUrl(section?.image_url ?? '');
            setImageFile(null);
            setCtaLabel(section?.cta_label ?? '');
            setCtaUrl(section?.cta_url ?? '');
            setIsVisible(section?.is_visible ?? true);
            setSortOrder(section?.sort_order ?? 0);
            setItems(section?.items ?? []);
            setKmTitle(section?.translations?.km?.title ?? '');
            setKmSubtitle(section?.translations?.km?.subtitle ?? '');
            setKmContent(section?.translations?.km?.content ?? '');
            setErrors({});
        }
    }, [open, section]);
    const handleSubmit = (event) => {
        event.preventDefault();
        setProcessing(true);
        const cleanItems = items.filter((item) => item.title.trim() !== '');
        const payload = {
            title,
            subtitle,
            badge,
            layout_type: layoutType,
            content,
            image_url: imageUrl,
            cta_label: ctaLabel,
            cta_url: ctaUrl,
            is_visible: isVisible ? 1 : 0,
            sort_order: sortOrder,
            items: cleanItems,
            translations: {
                km: {
                    title: kmTitle,
                    subtitle: kmSubtitle,
                    content: kmContent,
                },
            },
        };
        if (imageFile) {
            payload.image_file = imageFile;
        }
        const url = section
            ? PortfolioSectionController.update.url(section.id)
            : PortfolioSectionController.store.url();
        if (section) {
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
            <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>
                        {section
                            ? 'Edit Custom Section'
                            : 'Add New Portfolio Section'}
                    </DialogTitle>
                    <DialogDescription>
                        Create or update a section with text, pictures, cards,
                        CTA links, and optional Khmer translations.
                    </DialogDescription>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit}
                    className="flex-1 space-y-4 overflow-y-auto pr-1"
                >
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="grid gap-2 sm:col-span-2">
                            <Label htmlFor="sec-title">Section Title</Label>
                            <Input
                                id="sec-title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Experience, Services, Tech Stack"
                                required
                            />
                            <InputError message={errors.title} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sec-badge">Eyebrow Badge</Label>
                            <Input
                                id="sec-badge"
                                value={badge}
                                onChange={(e) => setBadge(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="sec-subtitle">Subtitle</Label>
                            <Input
                                id="sec-subtitle"
                                value={subtitle}
                                onChange={(e) => setSubtitle(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sec-layout">Layout Style</Label>
                            <select
                                id="sec-layout"
                                value={layoutType}
                                onChange={(e) => setLayoutType(e.target.value)}
                                className="h-9 border border-input bg-background px-3 text-sm"
                            >
                                <option value="text_image">
                                    Text + Picture
                                </option>
                                <option value="cards_grid">Cards Grid</option>
                                <option value="rich_text">
                                    Rich Text Banner
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sec-content">Content / Text</Label>
                        <textarea
                            id="sec-content"
                            rows={4}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full border border-input bg-transparent px-3 py-2 text-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        />
                        <InputError message={errors.content} />
                    </div>

                    <div className="border border-border/70 bg-muted/20 p-3">
                        <button
                            type="button"
                            onClick={() => setShowKhmer((v) => !v)}
                            className="flex w-full items-center justify-between font-mono text-xs font-medium text-primary"
                        >
                            <span className="flex items-center gap-1.5">
                                <Languages className="size-3.5" />
                                Khmer (ខ្មែរ) Translations (Optional)
                            </span>
                            <span>{showKhmer ? 'Hide' : 'Show'}</span>
                        </button>
                        {showKhmer && (
                            <div className="mt-3 space-y-2.5 border-t border-border/60 pt-3">
                                <Input
                                    placeholder="Section Title (ខ្មែរ)"
                                    value={kmTitle}
                                    onChange={(e) => setKmTitle(e.target.value)}
                                />
                                <Input
                                    placeholder="Subtitle (ខ្មែរ)"
                                    value={kmSubtitle}
                                    onChange={(e) =>
                                        setKmSubtitle(e.target.value)
                                    }
                                />
                                <textarea
                                    rows={2}
                                    placeholder="Content (ខ្មែរ)"
                                    value={kmContent}
                                    onChange={(e) =>
                                        setKmContent(e.target.value)
                                    }
                                    className="w-full border border-input bg-background px-3 py-2 text-sm"
                                />
                            </div>
                        )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="sec-img-url">Picture URL</Label>
                            <Input
                                id="sec-img-url"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sec-img-file">
                                Or Upload Picture
                            </Label>
                            <label
                                htmlFor="sec-img-file"
                                className="flex cursor-pointer items-center gap-2 border border-dashed border-input px-3 py-2 text-xs text-muted-foreground hover:bg-muted/40"
                            >
                                <Upload className="size-3.5" />
                                <span className="truncate">
                                    {imageFile
                                        ? imageFile.name
                                        : 'Choose picture (max 2MB)'}
                                </span>
                            </label>
                            <input
                                id="sec-img-file"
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

                    {layoutType === 'cards_grid' && (
                        <div className="space-y-2 border border-border/70 bg-muted/20 p-4">
                            <div className="flex items-center justify-between">
                                <Label>Cards in Grid</Label>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                        setItems((prev) => [
                                            ...prev,
                                            {
                                                title: '',
                                                subtitle: '',
                                                description: '',
                                                tag: '',
                                            },
                                        ])
                                    }
                                >
                                    <Plus className="mr-1 size-3.5" />
                                    Add Card
                                </Button>
                            </div>
                            <div className="space-y-3">
                                {items.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="space-y-2 border border-border bg-background p-3"
                                    >
                                        <div className="flex items-center gap-2">
                                            <Input
                                                placeholder="Card title"
                                                value={item.title}
                                                onChange={(e) =>
                                                    setItems((prev) =>
                                                        prev.map((r, i) =>
                                                            i === idx
                                                                ? {
                                                                      ...r,
                                                                      title: e
                                                                          .target
                                                                          .value,
                                                                  }
                                                                : r,
                                                        ),
                                                    )
                                                }
                                            />
                                            <Input
                                                placeholder="Tag (e.g. API)"
                                                className="w-32"
                                                value={item.tag ?? ''}
                                                onChange={(e) =>
                                                    setItems((prev) =>
                                                        prev.map((r, i) =>
                                                            i === idx
                                                                ? {
                                                                      ...r,
                                                                      tag: e
                                                                          .target
                                                                          .value,
                                                                  }
                                                                : r,
                                                        ),
                                                    )
                                                }
                                            />
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="ghost"
                                                onClick={() =>
                                                    setItems((prev) =>
                                                        prev.filter(
                                                            (_, i) => i !== idx,
                                                        ),
                                                    )
                                                }
                                                aria-label="Remove card"
                                            >
                                                <Trash2 className="size-4 text-destructive" />
                                            </Button>
                                        </div>
                                        <Input
                                            placeholder="Subtitle (optional)"
                                            value={item.subtitle ?? ''}
                                            onChange={(e) =>
                                                setItems((prev) =>
                                                    prev.map((r, i) =>
                                                        i === idx
                                                            ? {
                                                                  ...r,
                                                                  subtitle:
                                                                      e.target
                                                                          .value,
                                                              }
                                                            : r,
                                                    ),
                                                )
                                            }
                                        />
                                        <Input
                                            placeholder="Description (optional)"
                                            value={item.description ?? ''}
                                            onChange={(e) =>
                                                setItems((prev) =>
                                                    prev.map((r, i) =>
                                                        i === idx
                                                            ? {
                                                                  ...r,
                                                                  description:
                                                                      e.target
                                                                          .value,
                                                              }
                                                            : r,
                                                    ),
                                                )
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="grid gap-2">
                            <Label htmlFor="sec-cta-label">
                                CTA Button Label
                            </Label>
                            <Input
                                id="sec-cta-label"
                                value={ctaLabel}
                                onChange={(e) => setCtaLabel(e.target.value)}
                                placeholder="e.g. Explore GitHub"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sec-cta-url">CTA Button URL</Label>
                            <Input
                                id="sec-cta-url"
                                type="url"
                                value={ctaUrl}
                                onChange={(e) => setCtaUrl(e.target.value)}
                                placeholder="https://..."
                            />
                            <InputError message={errors.cta_url} />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={isVisible}
                                onCheckedChange={(checked) =>
                                    setIsVisible(Boolean(checked))
                                }
                            />
                            Visible to public
                        </label>
                        <div className="flex items-center gap-2">
                            <Label htmlFor="sec-order" className="text-xs">
                                Order
                            </Label>
                            <Input
                                id="sec-order"
                                type="number"
                                className="w-20"
                                value={sortOrder}
                                onChange={(e) =>
                                    setSortOrder(Number(e.target.value))
                                }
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
                            {section ? 'Save Section' : 'Create Section'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
