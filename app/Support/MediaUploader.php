<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;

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

                return 'data:'.$mimeType.';base64,'.base64_encode($contents);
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
