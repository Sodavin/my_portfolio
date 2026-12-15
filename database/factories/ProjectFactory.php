<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->unique()->sentence(3);

        return [
            'title' => Str::title($title),
            'slug' => Str::slug($title),
            'category' => fake()->randomElement(['Full-Stack', 'Frontend', 'Backend & Desktop']),
            'summary' => fake()->sentence(12),
            'description' => fake()->paragraph(3),
            'tech_stack' => ['React', 'TypeScript', 'PostgreSQL'],
            'image_url' => null,
            'live_url' => fake()->url(),
            'repo_url' => 'https://github.com/Sodavin',
            'is_featured' => false,
            'is_visible' => true,
            'sort_order' => 0,
        ];
    }
}
