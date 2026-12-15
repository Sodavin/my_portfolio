<?php

namespace Database\Factories;

use App\Models\Education;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Education>
 */
class EducationFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'degree' => "Bachelor's Degree in Computer Science",
            'institution' => fake()->company(),
            'location' => 'Phnom Penh',
            'period' => 'Dec 2024 - Present',
            'grade' => null,
            'description' => fake()->sentence(),
            'sort_order' => 0,
        ];
    }
}
