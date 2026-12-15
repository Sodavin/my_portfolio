<?php

namespace Database\Factories;

use App\Models\PortfolioProfile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PortfolioProfile>
 */
class PortfolioProfileFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'full_name' => 'Preap Sodavin',
            'handle' => 'Sodavin',
            'headline' => 'Computer Science Student & Full-Stack Developer',
            'availability_badge' => 'Open to Internship & Full-Stack Roles',
            'bio' => fake()->paragraph(),
            'about_heading' => 'Engineering full-stack products with clean code',
            'about_text' => fake()->paragraph(),
            'about_image_url' => null,
            'about_highlights' => [
                ['label' => 'Projects Shipped', 'value' => '10+'],
                ['label' => 'Primary Stack', 'value' => 'React & Django'],
            ],
            'avatar_url' => '/images/sodavin-profile.jpg',
            'cv_url' => '/cv/Preap_Sodavin_CV.pdf',
            'email' => 'sodavinpreap@gmail.com',
            'phone' => '092745025',
            'location' => 'Phnom Penh, Cambodia',
            'birth_date' => 'May 20, 2004',
            'github_url' => 'https://github.com/Sodavin',
            'linkedin_url' => 'https://www.linkedin.com/in/preap-sodavin-412110341',
            'website_url' => null,
            'section_meta' => [],
        ];
    }
}
