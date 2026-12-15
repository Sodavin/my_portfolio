<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\StoreCertificateRequest;
use App\Http\Requests\Portfolio\UpdateCertificateRequest;
use App\Models\Certificate;
use App\Support\MediaUploader;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;

class CertificateController extends Controller
{
    public function __construct(public MediaUploader $mediaUploader) {}

    public function store(StoreCertificateRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            null,
            'certificates',
        );

        unset($validated['image_file']);

        Certificate::query()->create([
            ...$validated,
            'image_url' => $imageUrl,
            'sort_order' => $validated['sort_order'] ?? ((int) Certificate::query()->max('sort_order') + 1),
        ]);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Certificate added.']);

        return back();
    }

    public function update(UpdateCertificateRequest $request, Certificate $certificate): RedirectResponse
    {
        $validated = $request->validated();

        $imageUrl = $this->mediaUploader->resolveMedia(
            $request->file('image_file'),
            $validated['image_url'] ?? null,
            $certificate->image_url,
            'certificates',
        );

        unset($validated['image_file']);

        if (array_key_exists('image_url', $validated) || $request->hasFile('image_file')) {
            $validated['image_url'] = $imageUrl;
        }

        $certificate->update($validated);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Certificate updated.']);

        return back();
    }

    public function destroy(Certificate $certificate): RedirectResponse
    {
        $certificate->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Certificate removed.']);

        return back();
    }
}
