<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StorePortfolioSectionRequest;
use App\Http\Requests\Portfolio\UpdatePortfolioSectionRequest;
use App\Models\PortfolioSection;
use App\Support\MediaUploader;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class PortfolioSectionController extends Controller
{
    public function __construct(public MediaUploader $mediaUploader) {}

    public function store(StorePortfolioSectionRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            null,
            'sections',
        );

        unset($validated['image_file']);

        PortfolioSection::query()->create([
            ...$validated,
            'image_url' => $imageUrl,
            'is_visible' => $validated['is_visible'] ?? true,
            'sort_order' => $validated['sort_order'] ?? ((int) PortfolioSection::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Section created.']);

        return back();
    }

    public function update(UpdatePortfolioSectionRequest $request, PortfolioSection $portfolioSection): RedirectResponse
    {
        $validated = $request->validated();

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            $portfolioSection->image_url,
            'sections',
        );

        unset($validated['image_file']);

        if (array_key_exists('image_url', $validated) || $request->hasFile('image_file')) {
            $validated['image_url'] = $imageUrl;
        }

        $portfolioSection->update($validated);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Section updated.']);

        return back();
    }

    public function destroy(PortfolioSection $portfolioSection): RedirectResponse
    {
        $portfolioSection->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Section deleted.']);

        return back();
    }
}
