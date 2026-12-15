<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePortfolioProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['sometimes', 'required', 'string', 'max:120'],
            'handle' => ['sometimes', 'required', 'string', 'max:60'],
            'headline' => ['sometimes', 'required', 'string', 'max:180'],
            'availability_badge' => ['nullable', 'string', 'max:120'],
            'bio' => ['sometimes', 'required', 'string', 'max:3000'],
            'about_heading' => ['nullable', 'string', 'max:200'],
            'about_text' => ['nullable', 'string', 'max:5000'],
            'about_image_url' => ['nullable', 'string', 'max:2048'],
            'about_image_file' => ['nullable', 'image', 'max:2048'],
            'about_highlights' => ['nullable', 'array', 'max:8'],
            'about_highlights.*.label' => ['required_with:about_highlights', 'string', 'max:80'],
            'about_highlights.*.value' => ['required_with:about_highlights', 'string', 'max:80'],
            'avatar_url' => ['nullable', 'string', 'max:2048'],
            'avatar_file' => ['nullable', 'image', 'max:2048'],
            'cv_url' => ['nullable', 'string', 'max:2048'],
            'cv_file' => ['nullable', 'file', 'mimes:pdf', 'max:4096'],
            'email' => ['sometimes', 'required', 'email', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'location' => ['nullable', 'string', 'max:255'],
            'birth_date' => ['nullable', 'string', 'max:60'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'website_url' => ['nullable', 'url', 'max:255'],
            'section_meta' => ['nullable', 'array'],
            'section_meta.*.title' => ['nullable', 'string', 'max:160'],
            'section_meta.*.subtitle' => ['nullable', 'string', 'max:300'],
            'section_meta.*.visible' => ['nullable', 'boolean'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.headline' => ['nullable', 'string', 'max:255'],
            'translations.km.availability_badge' => ['nullable', 'string', 'max:160'],
            'translations.km.bio' => ['nullable', 'string', 'max:4000'],
            'translations.km.about_heading' => ['nullable', 'string', 'max:255'],
            'translations.km.about_text' => ['nullable', 'string', 'max:6000'],
        ];
    }
}
