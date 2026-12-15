<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StoreSkillRequest;
use App\Http\Requests\Portfolio\UpdateSkillRequest;
use App\Models\Skill;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class SkillController extends Controller
{
    public function store(StoreSkillRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Skill::query()->create([
            ...$validated,
            'sort_order' => $validated['sort_order'] ?? ((int) Skill::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Skill added.']);

        return back();
    }

    public function update(UpdateSkillRequest $request, Skill $skill): RedirectResponse
    {
        $skill->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Skill updated.']);

        return back();
    }

    public function destroy(Skill $skill): RedirectResponse
    {
        $skill->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Skill removed.']);

        return back();
    }
}
