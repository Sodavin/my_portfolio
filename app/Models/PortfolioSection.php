<?php

namespace App\Models;

use Database\Factories\PortfolioSectionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string|null $subtitle
 * @property string|null $badge
 * @property string $layout_type
 * @property string|null $content
 * @property string|null $image_url
 * @property array<int, array{title: string, subtitle?: string, description?: string, tag?: string}>|null $items
 * @property array<string, array<string, string>>|null $translations
 * @property string|null $cta_label
 * @property string|null $cta_url
 * @property bool $is_visible
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'title',
    'subtitle',
    'badge',
    'layout_type',
    'content',
    'image_url',
    'items',
    'translations',
    'cta_label',
    'cta_url',
    'is_visible',
    'sort_order',
])]
class PortfolioSection extends Model
{
    /** @use HasFactory<PortfolioSectionFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'items' => 'array',
            'translations' => 'array',
            'is_visible' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
