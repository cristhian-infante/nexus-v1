<?php

namespace App\Http\Requests\Seguridad\Roles;

use Illuminate\Foundation\Http\FormRequest;

class AsignarRolesRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'roles' => 'nullable|array',
            'roles.*' => 'integer|exists:roles,id',
        ];
    }
}
