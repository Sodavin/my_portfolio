<?php

namespace App\Models;

use Database\Factories\PortfolioEventFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $event_type
 * @property int|null $target_id
 * @property string|null $target_label
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['event_type', 'target_id', 'target_label'])]
class PortfolioEvent extends Model
{
    /** @use HasFactory<PortfolioEventFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'target_id' => 'integer',
        ];
    }
}
