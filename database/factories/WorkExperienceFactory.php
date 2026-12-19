<?php

namespace Database\Factories;

use App\Models\WorkExperience;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkExperience>
 */
class WorkExperienceFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'role' => 'Software Engineering Intern',
            'company' => fake()->company(),
            'employment_type' => 'Internship',
            'location' => 'Phnom Penh',
            'period' => 'Jan 2027 - Present',
            'description' => fake()->sentence(),
            'sort_order' => 0,
        ];
    }
}
