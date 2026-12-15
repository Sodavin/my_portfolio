<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSkillRequest extends FormRequest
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
            'name' => ['sometimes', 'required', 'string', 'max:80'],
            'category' => ['sometimes', 'required', 'string', 'max:60'],
            'proficiency' => ['sometimes', 'required', 'integer', 'min:1', 'max:100'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.name' => ['nullable', 'string', 'max:120'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
