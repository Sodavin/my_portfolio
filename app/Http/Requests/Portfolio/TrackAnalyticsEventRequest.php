<?php

namespace App\Http\Requests\Portfolio;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TrackAnalyticsEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'event_type' => ['required', Rule::in(['project_preview', 'cv_download'])],
            'target_id' => ['nullable', 'integer', 'min:1'],
            'target_label' => ['nullable', 'string', 'max:180'],
        ];
    }
}
