<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StoreEducationRequest;
use App\Http\Requests\Portfolio\UpdateEducationRequest;
use App\Models\Education;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class EducationController extends Controller
{
    public function store(StoreEducationRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        Education::query()->create([
            ...$validated,
            'sort_order' => $validated['sort_order'] ?? ((int) Education::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Education entry added.']);

        return back();
    }

    public function update(UpdateEducationRequest $request, Education $education): RedirectResponse
    {
        $education->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Education entry updated.']);

        return back();
    }

    public function destroy(Education $education): RedirectResponse
    {
        $education->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Education entry removed.']);

        return back();
    }
}
