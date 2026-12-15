<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Http\Requests\Portfolio\TrackAnalyticsEventRequest;
use App\Models\PortfolioEvent;
use Illuminate\Http\JsonResponse;

class AnalyticsController extends Controller
{
    /**
     * Record a lightweight privacy-friendly portfolio interaction event.
     */
    public function store(TrackAnalyticsEventRequest $request): JsonResponse
    {
        PortfolioEvent::query()->create($request->validated());

        return response()->json(['ok' => true]);
    }
}
