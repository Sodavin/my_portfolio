<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StoreProjectRequest;
use App\Http\Requests\Portfolio\UpdateProjectRequest;
use App\Models\Project;
use App\Support\MediaUploader;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function __construct(public MediaUploader $mediaUploader) {}

    public function store(StoreProjectRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $baseSlug = Str::slug($validated['title']) ?: 'project';
        $slug = $baseSlug;
        $counter = 2;

        while (Project::query()->where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$counter;
            $counter++;
        }

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            null,
            'projects',
        );

        $caseStudy = $this->mergeGalleryUploads(
            $validated['case_study'] ?? null,
            $request->file('gallery_files'),
        );

        unset($validated['image_file'], $validated['gallery_files']);

        Project::query()->create([
            ...$validated,
            'slug' => $slug,
            'image_url' => $imageUrl,
            'case_study' => $caseStudy,
            'is_featured' => $validated['is_featured'] ?? false,
            'is_visible' => $validated['is_visible'] ?? true,
            'sort_order' => $validated['sort_order'] ?? ((int) Project::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project added.']);

        return back();
    }

    public function update(UpdateProjectRequest $request, Project $project): RedirectResponse
    {
        $validated = $request->validated();

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            $project->image_url,
            'projects',
        );

        if (array_key_exists('case_study', $validated) || $request->hasFile('gallery_files')) {
            $incomingCaseStudy = $validated['case_study'] ?? $project->case_study ?? [];
            if (is_array($project->case_study) && isset($project->case_study['network_topology']) && ! isset($incomingCaseStudy['network_topology'])) {
                $incomingCaseStudy['network_topology'] = $project->case_study['network_topology'];
            }
            $validated['case_study'] = $this->mergeGalleryUploads(
                $incomingCaseStudy,
                $request->file('gallery_files'),
            );
        }

        unset($validated['image_file'], $validated['gallery_files']);

        if (array_key_exists('image_url', $validated) || $request->hasFile('image_file')) {
            $validated['image_url'] = $imageUrl;
        }

        $project->update($validated);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project updated.']);

        return back();
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project deleted.']);

        return back();
    }

    /**
     * @param  array<string, mixed>|null  $caseStudy
     * @param  array<int, UploadedFile>|UploadedFile|null  $galleryFiles
     * @return array<string, mixed>|null
     */
    private function mergeGalleryUploads(?array $caseStudy, array|UploadedFile|null $galleryFiles): ?array
    {
        $files = is_array($galleryFiles) ? $galleryFiles : ($galleryFiles instanceof UploadedFile ? [$galleryFiles] : []);

        if ($caseStudy === null && $files === []) {
            return null;
        }

        $result = $caseStudy ?? [];
        $gallery = isset($result['gallery']) && is_array($result['gallery']) ? array_values($result['gallery']) : [];

        foreach ($files as $file) {
            $stored = $this->mediaUploader->resolveMedia($file, null, null, 'projects/gallery');
            if ($stored !== null) {
                $gallery[] = $stored;
            }
        }

        if ($gallery !== []) {
            $result['gallery'] = array_values(array_unique($gallery));
        }

        return $result === [] ? null : $result;
    }
}
