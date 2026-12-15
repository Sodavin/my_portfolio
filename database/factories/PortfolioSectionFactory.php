<?php

namespace Database\Factories;

use App\Models\PortfolioSection;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PortfolioSection>
 */
class PortfolioSectionFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'subtitle' => fake()->sentence(6),
            'badge' => 'CUSTOM SECTION',
            'layout_type' => 'text_image',
            'content' => fake()->paragraph(),
            'image_url' => null,
            'items' => null,
            'cta_label' => null,
            'cta_url' => null,
            'is_visible' => true,
            'sort_order' => 0,
        ];
    }
}
