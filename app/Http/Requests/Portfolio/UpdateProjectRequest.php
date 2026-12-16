<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProjectRequest extends FormRequest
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
            'title' => ['sometimes', 'required', 'string', 'max:160'],
            'category' => ['sometimes', 'required', 'string', 'max:60'],
            'summary' => ['sometimes', 'required', 'string', 'max:500'],
            'description' => ['sometimes', 'required', 'string', 'max:5000'],
            'tech_stack' => ['sometimes', 'required', 'array', 'min:1', 'max:20'],
            'tech_stack.*' => ['required', 'string', 'max:50'],
            'case_study' => ['nullable', 'array'],
            'case_study.problem' => ['nullable', 'string', 'max:2000'],
            'case_study.solution' => ['nullable', 'string', 'max:2000'],
            'case_study.outcome' => ['nullable', 'string', 'max:2000'],
            'case_study.gallery' => ['nullable', 'array', 'max:10'],
            'case_study.gallery.*' => ['required', 'string', 'max:2048'],
            'case_study.network_topology' => ['nullable', 'array'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.title' => ['nullable', 'string', 'max:200'],
            'translations.km.summary' => ['nullable', 'string', 'max:800'],
            'translations.km.description' => ['nullable', 'string', 'max:6000'],
            'image_url' => ['nullable', 'string', 'max:4096'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'gallery_files' => ['nullable', 'array', 'max:8'],
            'gallery_files.*' => ['image', 'max:4096'],
            'live_url' => ['nullable', 'url', 'max:500'],
            'repo_url' => ['nullable', 'url', 'max:500'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_visible' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
