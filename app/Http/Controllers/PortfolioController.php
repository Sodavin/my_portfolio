<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\PortfolioEvent;
use App\Models\PortfolioProfile;
use App\Models\PortfolioSection;
use App\Models\Project;
use App\Models\Skill;
use App\Models\WorkExperience;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * Render the public & inline-manageable portfolio experience.
     */
    public function index(Request $request): Response
    {
        $isAuthenticated = $request->user() !== null;

        if (! $isAuthenticated && ! $request->header('X-Inertia-Partial-Data')) {
            PortfolioEvent::query()->create([
                'event_type' => 'page_view',
            ]);
        }

        return Inertia::render('portfolio', [
            'profile' => PortfolioProfile::query()->first(),
            'canManage' => $isAuthenticated,
            'projects' => Inertia::defer(fn () => Project::query()
                ->when(! $isAuthenticated, fn ($query) => $query->where('is_visible', true))
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'skills' => Inertia::defer(fn () => Skill::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'educations' => Inertia::defer(fn () => Education::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'experiences' => Inertia::defer(fn () => WorkExperience::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'certificates' => Inertia::defer(fn () => Certificate::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'customSections' => Inertia::defer(fn () => PortfolioSection::query()
                ->when(! $isAuthenticated, fn ($query) => $query->where('is_visible', true))
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()),
            'messages' => Inertia::defer(fn () => $isAuthenticated
                ? ContactMessage::query()->latest()->limit(50)->get()
                : []),
            'analytics' => Inertia::defer(fn () => $isAuthenticated ? $this->buildAnalyticsSummary() : null),
        ]);
    }

    /**
     * @return array{
     *     totalViews: int,
     *     viewsLast7Days: int,
     *     totalPreviews: int,
     *     totalCvDownloads: int,
     *     topProjects: array<int, array{label: string, count: int}>
     * }
     */
    private function buildAnalyticsSummary(): array
    {
        $topProjects = PortfolioEvent::query()
            ->where('event_type', 'project_preview')
            ->whereNotNull('target_label')
            ->selectRaw('target_label, COUNT(*) as aggregate_count')
            ->groupBy('target_label')
            ->orderByDesc('aggregate_count')
            ->limit(5)
            ->get()
            ->map(fn (PortfolioEvent $event): array => [
                'label' => (string) $event->target_label,
                'count' => (int) $event->getAttribute('aggregate_count'),
            ])
            ->all();

        return [
            'totalViews' => PortfolioEvent::query()->where('event_type', 'page_view')->count(),
            'viewsLast7Days' => PortfolioEvent::query()
                ->where('event_type', 'page_view')
                ->where('created_at', '>=', now()->subDays(7))
                ->count(),
            'totalPreviews' => PortfolioEvent::query()->where('event_type', 'project_preview')->count(),
            'totalCvDownloads' => PortfolioEvent::query()->where('event_type', 'cv_download')->count(),
            'topProjects' => $topProjects,
        ];
    }
}
