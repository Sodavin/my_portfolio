<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $uuid
 * @property string $directory
 * @property string $mime_type
 * @property string $content
 * @property int $size_bytes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'uuid',
    'directory',
    'mime_type',
    'content',
    'size_bytes',
])]
class PortfolioMedia extends Model
{
    protected $table = 'portfolio_media';
}
