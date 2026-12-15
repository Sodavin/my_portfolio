<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCertificateRequest extends FormRequest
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
            'issuer' => ['nullable', 'string', 'max:160'],
            'issued_date' => ['nullable', 'string', 'max:80'],
            'credential_summary' => ['nullable', 'string', 'max:2000'],
            'translations' => ['nullable', 'array'],
            'translations.km' => ['nullable', 'array'],
            'translations.km.title' => ['nullable', 'string', 'max:200'],
            'translations.km.credential_summary' => ['nullable', 'string', 'max:2500'],
            'credential_url' => ['nullable', 'url', 'max:500'],
            'image_url' => ['nullable', 'string', 'max:2048'],
            'image_file' => ['nullable', 'image', 'max:2048'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:9999'],
        ];
    }
}
