<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEducationRequest extends FormRequest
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
            'degree' => ['sometimes', 'required', 'string', 'max:160'],
            'institution' => ['sometimes', 'required', 'string', 'max:160'],
            'location' => ['nullable', 'string', 'max:120'],
            'period' => ['sometimes', 'required', 'string', 'max:80'],
            'grade' => ['nullable', 'string', 'max:80'],
            'description' => ['nullable', 'string', 'max:2000'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.degree' => ['nullable', 'string', 'max:200'],
            'translations.km.description' => ['nullable', 'string', 'max:2500'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
