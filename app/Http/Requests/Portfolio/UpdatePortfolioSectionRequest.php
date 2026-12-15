<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePortfolioSectionRequest extends FormRequest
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
            'subtitle' => ['nullable', 'string', 'max:300'],
            'badge' => ['nullable', 'string', 'max:60'],
            'layout_type' => ['sometimes', 'required', Rule::in(['text_image', 'cards_grid', 'rich_text'])],
            'content' => ['nullable', 'string', 'max:8000'],
            'image_url' => ['nullable', 'string', 'max:2048'],
            'image_file' => ['nullable', 'image', 'max:2048'],
            'items' => ['nullable', 'array', 'max:12'],
            'items.*.title' => ['required_with:items', 'string', 'max:120'],
            'items.*.subtitle' => ['nullable', 'string', 'max:160'],
            'items.*.description' => ['nullable', 'string', 'max:600'],
            'items.*.tag' => ['nullable', 'string', 'max:40'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.title' => ['nullable', 'string', 'max:200'],
            'translations.km.subtitle' => ['nullable', 'string', 'max:400'],
            'translations.km.content' => ['nullable', 'string', 'max:9000'],
            'cta_label' => ['nullable', 'string', 'max:80'],
            'cta_url' => ['nullable', 'url', 'max:500'],
            'is_visible' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
