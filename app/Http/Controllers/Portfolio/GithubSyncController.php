<?php

namespace App\Http\Controllers\Portfolio;

use App\Http\Controllers\Controller;
use App\Models\PortfolioProfile;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Inertia\Inertia;

class GithubSyncController extends Controller
{
    /**
     * Sync public repositories and live metadata from GitHub.
     */
    public function store(): RedirectResponse
    {
        $profile = PortfolioProfile::query()->first();
        $username = 'Sodavin';

        if ($profile?->github_url) {
            $path = trim((string) parse_url($profile->github_url, PHP_URL_PATH), '/');
            if ($path !== '') {
                $username = explode('/', $path)[0];
            }
        }

        $response = Http::timeout(10)
            ->withHeaders([
                'User-Agent' => 'Sodavin-Portfolio-App',
                'Accept' => 'application/vnd.github+json',
            ])
            ->get("https://api.github.com/users/{$username}/repos", [
                'per_page' => 100,
                'sort' => 'updated',
            ]);

        if (! $response->successful()) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Could not reach GitHub API right now.',
            ]);

            return back();
        }

        $repos = $response->json();
        if (! is_array($repos)) {
            return back();
        }

        $updatedCount = 0;
        $createdCount = 0;
        $maxOrder = (int) Project::query()->max('sort_order');

        foreach ($repos as $repo) {
            if (! is_array($repo) || ($repo['fork'] ?? false) === true) {
                continue;
            }

            $name = (string) ($repo['name'] ?? '');
            $fullName = (string) ($repo['full_name'] ?? '');
            $htmlUrl = (string) ($repo['html_url'] ?? '');

            if ($name === '' || $fullName === '') {
                continue;
            }

            // Skip profile README repo.
            if (Str::lower($name) === Str::lower($username)) {
                continue;
            }

            $homepage = trim((string) ($repo['homepage'] ?? ''));
            $language = $repo['language'] ? (string) $repo['language'] : null;
            $stars = (int) ($repo['stargazers_count'] ?? 0);
            $pushedAt = isset($repo['pushed_at']) ? Carbon::parse((string) $repo['pushed_at']) : null;

            $existing = Project::query()
                ->where('github_repo_full_name', $fullName)
                ->orWhere('repo_url', $htmlUrl)
                ->first();

            if ($existing) {
                $existing->update([
                    'github_repo_full_name' => $fullName,
                    'github_stars' => $stars,
                    'github_language' => $language,
                    'github_pushed_at' => $pushedAt,
                    'live_url' => $existing->live_url ?: ($homepage !== '' ? $homepage : null),
                ]);
                $updatedCount++;

                continue;
            }

            $baseSlug = Str::slug($name) ?: 'github-repo';
            $slug = $baseSlug;
            $suffix = 2;
            while (Project::query()->where('slug', $slug)->exists()) {
                $slug = $baseSlug.'-'.$suffix;
                $suffix++;
            }

            $description = trim((string) ($repo['description'] ?? ''));
            $maxOrder++;

            Project::query()->create([
                'title' => Str::of($name)->replace(['_', '-'], ' ')->title()->toString(),
                'slug' => $slug,
                'category' => $language === 'Python' || $language === 'C#' ? 'Backend & Desktop' : 'Frontend',
                'summary' => $description !== '' ? Str::limit($description, 200) : "GitHub repository ({$fullName}) synced from GitHub.",
                'description' => $description !== '' ? $description : "Synced repository {$fullName} from GitHub.",
                'tech_stack' => array_values(array_filter([$language, 'GitHub'])),
                'live_url' => $homepage !== '' ? $homepage : null,
                'repo_url' => $htmlUrl,
                'github_repo_full_name' => $fullName,
                'github_stars' => $stars,
                'github_language' => $language,
                'github_pushed_at' => $pushedAt,
                'is_featured' => false,
                'is_visible' => true,
                'sort_order' => $maxOrder,
            ]);
            $createdCount++;
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "GitHub synced: {$updatedCount} updated, {$createdCount} imported.",
        ]);

        return back();
    }
}
