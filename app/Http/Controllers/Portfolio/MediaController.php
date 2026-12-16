<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\PortfolioMedia;
use Illuminate\Http\Response;

class MediaController extends Controller
{
    /**
     * Serve a database-backed uploaded media asset with immutable cache headers.
     */
    public function show(string $uuid): Response
    {
        $media = PortfolioMedia::query()->where('uuid', $uuid)->firstOrFail();

        $binary = base64_decode($media->content, true);

        if ($binary === false) {
            abort(404);
        }

        return response($binary, 200, [
            'Content-Type' => $media->mime_type,
            'Content-Length' => (string) strlen($binary),
            'Cache-Control' => 'public, max-age=31536000, immutable',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
