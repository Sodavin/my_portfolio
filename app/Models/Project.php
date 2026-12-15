<?php

namespace App\Models;

use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string $category
 * @property string $summary
 * @property string $description
 * @property array<int, string> $tech_stack
 * @property array<string, mixed>|null $case_study
 * @property array<string, array<string, string>>|null $translations
 * @property string|null $image_url
 * @property string|null $live_url
 * @property string|null $repo_url
 * @property string|null $github_repo_full_name
 * @property int|null $github_stars
 * @property string|null $github_language
 * @property Carbon|null $github_pushed_at
 * @property int|null $last_status_code
 * @property int|null $last_latency_ms
 * @property Carbon|null $last_checked_at
 * @property bool $is_featured
 * @property bool $is_visible
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'title',
    'slug',
    'category',
    'summary',
    'description',
    'tech_stack',
    'case_study',
    'translations',
    'image_url',
    'live_url',
    'repo_url',
    'github_repo_full_name',
    'github_stars',
    'github_language',
    'github_pushed_at',
    'last_status_code',
    'last_latency_ms',
    'last_checked_at',
    'is_featured',
    'is_visible',
    'sort_order',
])]
class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'tech_stack' => 'array',
            'case_study' => 'array',
            'translations' => 'array',
            'github_stars' => 'integer',
            'github_pushed_at' => 'datetime',
            'last_status_code' => 'integer',
            'last_latency_ms' => 'integer',
            'last_checked_at' => 'datetime',
            'is_featured' => 'boolean',
            'is_visible' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
