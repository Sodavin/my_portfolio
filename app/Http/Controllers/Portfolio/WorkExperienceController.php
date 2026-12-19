<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StoreWorkExperienceRequest;
use App\Http\Requests\Portfolio\UpdateWorkExperienceRequest;
use App\Models\WorkExperience;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class WorkExperienceController extends Controller
{
    public function store(StoreWorkExperienceRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        WorkExperience::query()->create([
            ...$validated,
            'sort_order' => $validated['sort_order'] ?? ((int) WorkExperience::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Work experience added.']);

        return back();
    }

    public function update(UpdateWorkExperienceRequest $request, WorkExperience $workExperience): RedirectResponse
    {
        $workExperience->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Work experience updated.']);

        return back();
    }

    public function destroy(WorkExperience $workExperience): RedirectResponse
    {
        $workExperience->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Work experience removed.']);

        return back();
    }
}
