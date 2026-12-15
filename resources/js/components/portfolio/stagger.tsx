import type { CSSProperties, ReactNode } from 'react';
import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type StaggerItemProps = {
    index?: number;
    className?: string;
    children: ReactNode;
};

export function StaggerItem({
    index = 0,
    className,
    children,
}: StaggerItemProps) {
    return (
        <div
            className={cn('stagger-item', className)}
            style={
                {
                    '--stagger-index': index,
                } as CSSProperties
            }
        >
            {children}
        </div>
    );
}

type SectionHeaderProps = {
    eyebrow: string;
    title: string;
    subtitle?: string | null;
    canEdit?: boolean;
    isHidden?: boolean;
    onEdit?: () => void;
    actions?: ReactNode;
};

export function SectionHeader({
    eyebrow,
    title,
    subtitle,
    canEdit = false,
    isHidden = false,
    onEdit,
    actions,
}: SectionHeaderProps) {
    const { t } = useLanguage();

    return (
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-primary uppercase">
                        <span className="size-1.5 bg-primary" />
                        {eyebrow}
                    </span>
                    {isHidden && (
                        <span className="border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                            {t('hiddenFromVisitors')}
                        </span>
                    )}
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {title}
                </h2>
                {subtitle && (
                    <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                        {subtitle}
                    </p>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {actions}
                {canEdit && onEdit && (
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={onEdit}
                        className="gap-1.5 border-dashed border-primary/40 text-primary hover:bg-primary/10"
                    >
                        <Pencil className="size-3.5" />
                        {t('editSection')}
                    </Button>
                )}
            </div>
        </div>
    );
}
