<?php

namespace App\Models;

use Database\Factories\PortfolioProfileFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $full_name
 * @property string $handle
 * @property string $headline
 * @property string|null $availability_badge
 * @property string $bio
 * @property string|null $about_heading
 * @property string|null $about_text
 * @property string|null $about_image_url
 * @property array<int, array{label: string, value: string}>|null $about_highlights
 * @property string|null $avatar_url
 * @property string|null $cv_url
 * @property string $email
 * @property string|null $phone
 * @property string|null $location
 * @property string|null $birth_date
 * @property string|null $github_url
 * @property string|null $linkedin_url
 * @property string|null $website_url
 * @property array<string, array{title?: string, subtitle?: string, visible?: bool}>|null $section_meta
 * @property array<string, array<string, string>>|null $translations
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'full_name',
    'handle',
    'headline',
    'availability_badge',
    'bio',
    'about_heading',
    'about_text',
    'about_image_url',
    'about_highlights',
    'avatar_url',
    'cv_url',
    'email',
    'phone',
    'location',
    'birth_date',
    'github_url',
    'linkedin_url',
    'website_url',
    'section_meta',
    'translations',
])]
class PortfolioProfile extends Model
{
    /** @use HasFactory<PortfolioProfileFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'about_highlights' => 'array',
            'section_meta' => 'array',
            'translations' => 'array',
        ];
    }
}
