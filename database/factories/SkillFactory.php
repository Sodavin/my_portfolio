<?php

namespace Database\Factories;

use App\Models\Skill;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Skill>
 */
class SkillFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->word(),
            'category' => fake()->randomElement(['Programming', 'Frontend', 'Backend', 'Database', 'Tools & Cloud', 'Soft Skills']),
            'proficiency' => fake()->numberBetween(70, 98),
            'sort_order' => 0,
        ];
    }
}
