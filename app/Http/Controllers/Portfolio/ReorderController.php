<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\ReorderPortfolioRequest;
use App\Models\Certificate;
use App\Models\Education;
use App\Models\PortfolioSection;
use App\Models\Project;
use App\Models\Skill;
use App\Models\WorkExperience;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ReorderController extends Controller
{
    /**
     * Reorder portfolio items visually.
     */
    public function store(ReorderPortfolioRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $modelClass = match ($validated['model']) {
            'projects' => Project::class,
            'skills' => Skill::class,
            'educations' => Education::class,
            'experiences' => WorkExperience::class,
            'certificates' => Certificate::class,
            'sections' => PortfolioSection::class,
            default => abort(422, 'Unsupported reorder target.'),
        };

        $ids = is_array($validated['ids'] ?? null) ? $validated['ids'] : [];

        DB::transaction(function () use ($modelClass, $ids): void {
            foreach ($ids as $index => $id) {
                $modelClass::query()
                    ->where('id', $id)
                    ->update(['sort_order' => $index + 1]);
            }
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Order updated.',
        ]);

        return back();
    }
}
