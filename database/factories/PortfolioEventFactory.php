<?php

namespace Database\Factories;

use App\Models\PortfolioEvent;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PortfolioEvent>
 */
class PortfolioEventFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'event_type' => 'page_view',
            'target_id' => null,
            'target_label' => null,
        ];
    }
}
