import { Link } from '@inertiajs/react';
import { ArrowLeft, Languages } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { lang, toggleLanguage, t } = useLanguage();

    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center bg-background p-6 md:p-10">
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="tech-grid-bg absolute inset-0 opacity-65" />
                <div
                    className="absolute -top-32 left-1/2 h-[380px] w-[620px] -translate-x-1/2 blur-[120px]"
                    style={{ background: 'var(--accent-glow)' }}
                />
            </div>

            <div className="w-full max-w-md space-y-6">
                <div className="flex items-center justify-between">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-2.5 font-mono text-sm font-bold text-foreground"
                    >
                        <AppLogoIcon className="size-9" />
                        <span>&lt;Sodavin /&gt;</span>
                    </Link>

                    <div className="flex items-center gap-1.5">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={toggleLanguage}
                            className="gap-1.5 font-mono text-xs"
                        >
                            <Languages className="size-3.5" />
                            {lang === 'en' ? 'ខ្មែរ' : 'EN'}
                        </Button>
                        <Button variant="ghost" size="sm" asChild>
                            <Link
                                href={home()}
                                className="gap-1.5 font-mono text-xs text-muted-foreground"
                            >
                                <ArrowLeft className="size-3.5" />
                                {t('backToPortfolio')}
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="border border-border/80 bg-card/95 p-6 backdrop-blur-md sm:p-8">
                    <div className="mb-6 space-y-1.5 text-center">
                        <span className="inline-flex items-center gap-1.5 border border-primary/25 bg-primary/10 px-3 py-0.5 font-mono text-[11px] font-medium text-primary">
                            {t('loginBadge')}
                        </span>
                        <h1 className="pt-2 text-2xl font-bold tracking-tight text-foreground">
                            {title}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
