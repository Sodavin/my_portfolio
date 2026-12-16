<?php

namespace App\Support;

use App\Models\PortfolioMedia;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

class MediaUploader
{
    /**
     * Store an uploaded media file or fall back to an existing/provided URL.
     */
    public function resolveMedia(?UploadedFile $file, ?string $urlInput, ?string $currentUrl = null, string $directory = 'media'): ?string
    {
        if ($file instanceof UploadedFile) {
            if (config('filesystems.default') === 'database') {
                $contents = $file->get();

                if ($contents === false) {
                    return $currentUrl;
                }

                $mimeType = $file->getMimeType() ?: 'application/octet-stream';
                $media = PortfolioMedia::query()->create([
                    'uuid' => (string) Str::uuid(),
                    'directory' => $directory,
                    'mime_type' => substr($mimeType, 0, 120),
                    'content' => base64_encode($contents),
                    'size_bytes' => strlen($contents),
                ]);

                return '/media/'.$media->uuid;
            }

            $path = $file->store('portfolio/'.$directory, 'public');

            if ($path === false) {
                return $currentUrl;
            }

            return '/storage/'.$path;
        }

        if ($urlInput !== null) {
            $trimmed = trim($urlInput);

            return $trimmed === '' ? null : $trimmed;
        }

        return $currentUrl;
    }
}
