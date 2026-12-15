<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Throwable;

class DeploymentStatusController extends Controller
{
    /**
     * Check live HTTP status and response latency for deployed project URLs.
     */
    public function store(): RedirectResponse
    {
        $projects = Project::query()
            ->whereNotNull('live_url')
            ->where('live_url', '!=', '')
            ->get();

        $checked = 0;

        foreach ($projects as $project) {
            $url = (string) $project->live_url;
            $start = hrtime(true);
            $statusCode = 0;

            try {
                $response = Http::timeout(5)->head($url);
                if ($response->status() === 405) {
                    $response = Http::timeout(5)->get($url);
                }
                $statusCode = $response->status();
            } catch (Throwable) {
                $statusCode = 0;
            }

            $latencyMs = (int) round((hrtime(true) - $start) / 1_000_000);

            $project->update([
                'last_status_code' => $statusCode,
                'last_latency_ms' => $latencyMs,
                'last_checked_at' => now(),
            ]);
            $checked++;
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Checked status for {$checked} deployed project(s).",
        ]);

        return back();
    }
}
