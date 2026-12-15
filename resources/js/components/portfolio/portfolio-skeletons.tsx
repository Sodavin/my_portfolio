import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';

export function HeroSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-6">
                    <Skeleton className="skeleton-shimmer h-7 w-56" />
                    <div className="space-y-3">
                        <Skeleton className="skeleton-shimmer h-12 w-4/5" />
                        <Skeleton className="skeleton-shimmer h-7 w-3/5" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="skeleton-shimmer h-4 w-full" />
                        <Skeleton className="skeleton-shimmer h-4 w-11/12" />
                        <Skeleton className="skeleton-shimmer h-4 w-3/4" />
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Skeleton className="skeleton-shimmer h-10 w-36" />
                        <Skeleton className="skeleton-shimmer h-10 w-36" />
                        <Skeleton className="skeleton-shimmer h-10 w-28" />
                    </div>
                </div>
                <div className="border border-border/60 bg-card p-6">
                    <div className="flex flex-col items-center gap-5">
                        <Skeleton className="skeleton-shimmer size-36" />
                        <Skeleton className="skeleton-shimmer h-5 w-40" />
                        <Skeleton className="skeleton-shimmer h-28 w-full" />
                    </div>
                </div>
            </div>
        </section>
    );
}

export function AboutSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-28" />
                <Skeleton className="skeleton-shimmer h-8 w-72" />
            </div>
            <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                <Skeleton className="skeleton-shimmer min-h-[340px] w-full" />
                <div className="space-y-5">
                    <Skeleton className="skeleton-shimmer h-7 w-4/5" />
                    <div className="space-y-2.5">
                        <Skeleton className="skeleton-shimmer h-4 w-full" />
                        <Skeleton className="skeleton-shimmer h-4 w-full" />
                        <Skeleton className="skeleton-shimmer h-4 w-5/6" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <Skeleton
                                key={index}
                                className="skeleton-shimmer h-20"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function SkillsSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-32" />
                <Skeleton className="skeleton-shimmer h-8 w-80" />
                <Skeleton className="skeleton-shimmer h-4 w-64" />
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="space-y-4 border border-border/60 bg-card p-5"
                    >
                        <div className="flex items-center justify-between">
                            <Skeleton className="skeleton-shimmer h-5 w-32" />
                            <Skeleton className="skeleton-shimmer h-5 w-10" />
                        </div>
                        <div className="space-y-3">
                            <Skeleton className="skeleton-shimmer h-8 w-full" />
                            <Skeleton className="skeleton-shimmer h-8 w-full" />
                            <Skeleton className="skeleton-shimmer h-8 w-4/5" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function ProjectsSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-2">
                    <Skeleton className="skeleton-shimmer h-6 w-32" />
                    <Skeleton className="skeleton-shimmer h-8 w-80" />
                </div>
                <div className="flex gap-2">
                    <Skeleton className="skeleton-shimmer h-9 w-16" />
                    <Skeleton className="skeleton-shimmer h-9 w-24" />
                    <Skeleton className="skeleton-shimmer h-9 w-24" />
                </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex flex-col overflow-hidden border border-border/60 bg-card"
                    >
                        <Skeleton className="skeleton-shimmer aspect-[16/10] w-full" />
                        <div className="flex flex-1 flex-col gap-3 p-5">
                            <div className="flex items-center justify-between">
                                <Skeleton className="skeleton-shimmer h-5 w-20" />
                                <Skeleton className="skeleton-shimmer h-4 w-16" />
                            </div>
                            <Skeleton className="skeleton-shimmer h-6 w-4/5" />
                            <Skeleton className="skeleton-shimmer h-4 w-full" />
                            <Skeleton className="skeleton-shimmer h-4 w-2/3" />
                            <div className="mt-2 flex gap-2">
                                <Skeleton className="skeleton-shimmer h-6 w-16" />
                                <Skeleton className="skeleton-shimmer h-6 w-16" />
                                <Skeleton className="skeleton-shimmer h-6 w-16" />
                            </div>
                            <div className="mt-auto flex gap-2 pt-3">
                                <Skeleton className="skeleton-shimmer h-9 flex-1" />
                                <Skeleton className="skeleton-shimmer h-9 w-24" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function TimelineSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-32" />
                <Skeleton className="skeleton-shimmer h-8 w-72" />
            </div>
            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="space-y-3 border border-border/60 bg-card p-6"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <Skeleton className="skeleton-shimmer h-6 w-64" />
                            <Skeleton className="skeleton-shimmer h-6 w-32" />
                        </div>
                        <Skeleton className="skeleton-shimmer h-4 w-48" />
                        <Skeleton className="skeleton-shimmer h-4 w-5/6" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function CertificatesSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-36" />
                <Skeleton className="skeleton-shimmer h-8 w-64" />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
                {Array.from({ length: 2 }).map((_, index) => (
                    <div
                        key={index}
                        className="space-y-3 border border-border/60 bg-card p-6"
                    >
                        <Skeleton className="skeleton-shimmer h-5 w-24" />
                        <Skeleton className="skeleton-shimmer h-6 w-3/4" />
                        <Skeleton className="skeleton-shimmer h-4 w-1/2" />
                        <Skeleton className="skeleton-shimmer h-4 w-full" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function CustomSectionSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-28" />
                <Skeleton className="skeleton-shimmer h-8 w-72" />
            </div>
            <div className="grid gap-5 md:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <div
                        key={index}
                        className="space-y-3 border border-border/60 bg-card p-6"
                    >
                        <Skeleton className="skeleton-shimmer h-5 w-20" />
                        <Skeleton className="skeleton-shimmer h-6 w-3/4" />
                        <Skeleton className="skeleton-shimmer h-4 w-full" />
                        <Skeleton className="skeleton-shimmer h-4 w-5/6" />
                    </div>
                ))}
            </div>
        </section>
    );
}

export function ContactSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-8 space-y-2">
                <Skeleton className="skeleton-shimmer h-6 w-28" />
                <Skeleton className="skeleton-shimmer h-8 w-64" />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-4">
                    <Skeleton className="skeleton-shimmer h-20" />
                    <Skeleton className="skeleton-shimmer h-20" />
                    <Skeleton className="skeleton-shimmer h-20" />
                </div>
                <div className="space-y-4 border border-border/60 bg-card p-6">
                    <Skeleton className="skeleton-shimmer h-10 w-full" />
                    <Skeleton className="skeleton-shimmer h-10 w-full" />
                    <Skeleton className="skeleton-shimmer h-28 w-full" />
                    <Skeleton className="skeleton-shimmer h-10 w-40" />
                </div>
            </div>
        </section>
    );
}

export function LoadingSpinnerPill({
    label = 'Syncing portfolio...',
}: {
    label?: string;
}) {
    return (
        <div className="inline-flex items-center gap-2 border border-primary/30 bg-background/90 px-3 py-1.5 font-mono text-xs text-primary backdrop-blur">
            <Spinner className="size-3.5 text-primary" />
            <span>{label}</span>
        </div>
    );
}
