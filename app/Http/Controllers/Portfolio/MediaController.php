<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\PortfolioMedia;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class MediaController extends Controller
{
    /**
     * Serve a database-backed uploaded media asset with Vercel Edge CDN & immutable cache headers.
     */
    public function show(Request $request, string $uuid): Response
    {
        $media = PortfolioMedia::query()->where('uuid', $uuid)->firstOrFail();

        $etag = '"'.md5($media->uuid.'|'.$media->size_bytes.'|'.(string) $media->updated_at).'"';
        $cacheHeaders = [
            'Cache-Control' => 'public, max-age=31536000, s-maxage=31536000, immutable',
            'ETag' => $etag,
            'X-Content-Type-Options' => 'nosniff',
        ];

        if ($request->headers->get('If-None-Match') === $etag) {
            return response('', 304, $cacheHeaders);
        }

        $binary = base64_decode($media->content, true);

        if ($binary === false) {
            abort(404);
        }

        return response($binary, 200, [
            ...$cacheHeaders,
            'Content-Type' => $media->mime_type,
            'Content-Length' => (string) strlen($binary),
        ]);
    }
}
