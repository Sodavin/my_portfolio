<?php

namespace Database\Factories;

use App\Models\Certificate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Certificate>
 */
class CertificateFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'issuer' => fake()->company(),
            'issued_date' => 'Dec 2022',
            'credential_summary' => fake()->sentence(),
            'credential_url' => null,
            'image_url' => null,
            'sort_order' => 0,
        ];
    }
}
