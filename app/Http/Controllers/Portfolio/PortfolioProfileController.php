<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\UpdatePortfolioProfileRequest;
use App\Models\PortfolioProfile;
use App\Support\MediaUploader;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class PortfolioProfileController extends Controller
{
    public function __construct(public MediaUploader $mediaUploader) {}

    /**
     * Update the main portfolio profile, hero, about, contact, or section metadata.
     */
    public function update(UpdatePortfolioProfileRequest $request): RedirectResponse
    {
        $profile = PortfolioProfile::query()->firstOrFail();
        $validated = $request->validated();

        $avatarUrl = $this->mediaUploader->resolveMedia(
            $request->file('avatar_file'),
            $validated['avatar_url'] ?? null,
            $profile->avatar_url,
            'avatars',
        );

        $aboutImageUrl = $this->mediaUploader->resolveMedia(
            $request->file('about_image_file'),
            $validated['about_image_url'] ?? null,
            $profile->about_image_url,
            'about',
        );

        $cvUrl = $this->mediaUploader->resolveMedia(
            $request->file('cv_file'),
            $validated['cv_url'] ?? null,
            $profile->cv_url,
            'cv',
        );

        unset(
            $validated['avatar_file'],
            $validated['about_image_file'],
            $validated['cv_file'],
        );

        if (array_key_exists('avatar_url', $validated) || $request->hasFile('avatar_file')) {
            $validated['avatar_url'] = $avatarUrl;
        }

        if (array_key_exists('about_image_url', $validated) || $request->hasFile('about_image_file')) {
            $validated['about_image_url'] = $aboutImageUrl;
        }

        if (array_key_exists('cv_url', $validated) || $request->hasFile('cv_file')) {
            $validated['cv_url'] = $cvUrl;
        }

        if (isset($validated['section_meta']) && is_array($profile->section_meta)) {
            $validated['section_meta'] = array_replace_recursive(
                $profile->section_meta,
                $validated['section_meta'],
            );
        }

        $profile->update($validated);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Portfolio updated.']);

        return back();
    }
}
