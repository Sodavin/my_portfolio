import { BarChart3, Download, Eye, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage } from '@/lib/i18n';
import type { AnalyticsSummary } from '@/types';

type AnalyticsModalProps = {
    open: boolean;
    analytics?: AnalyticsSummary | null;
    onClose: () => void;
};

export function AnalyticsModal({
    open,
    analytics,
    onClose,
}: AnalyticsModalProps) {
    const { t } = useLanguage();

    return (
        <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <BarChart3 className="size-5 text-primary" />
                        {t('analyticsTitle')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('analyticsSubtitle')}
                    </DialogDescription>
                </DialogHeader>

                {!analytics ? (
                    <div className="grid grid-cols-2 gap-3">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="h-20" />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="border border-border bg-muted/20 p-4">
                                <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                                    <Users className="size-3.5 text-primary" />
                                    Total Page Views
                                </p>
                                <p className="mt-1 text-2xl font-bold text-foreground">
                                    {analytics.totalViews}
                                </p>
                            </div>
                            <div className="border border-border bg-muted/20 p-4">
                                <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                                    <Users className="size-3.5 text-emerald-500" />
                                    Last 7 Days
                                </p>
                                <p className="mt-1 text-2xl font-bold text-foreground">
                                    {analytics.viewsLast7Days}
                                </p>
                            </div>
                            <div className="border border-border bg-muted/20 p-4">
                                <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                                    <Eye className="size-3.5 text-primary" />
                                    Project Previews
                                </p>
                                <p className="mt-1 text-2xl font-bold text-foreground">
                                    {analytics.totalPreviews}
                                </p>
                            </div>
                            <div className="border border-border bg-muted/20 p-4">
                                <p className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                                    <Download className="size-3.5 text-primary" />
                                    CV Downloads / Opens
                                </p>
                                <p className="mt-1 text-2xl font-bold text-foreground">
                                    {analytics.totalCvDownloads}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2 border border-border p-4">
                            <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                                Top Previewed Projects
                            </h3>
                            {analytics.topProjects.length === 0 ? (
                                <p className="text-xs text-muted-foreground">
                                    No project preview events recorded yet.
                                </p>
                            ) : (
                                <div className="space-y-2">
                                    {analytics.topProjects.map((item) => (
                                        <div
                                            key={item.label}
                                            className="flex items-center justify-between border-b border-border/60 pb-1.5 text-sm last:border-b-0 last:pb-0"
                                        >
                                            <span className="truncate font-medium text-foreground">
                                                {item.label}
                                            </span>
                                            <span className="font-mono text-xs text-primary">
                                                {item.count}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose}>
                        Close
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
