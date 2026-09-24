<?php

namespace App\Http\Requests\Software;

use Illuminate\Validation\Validator;

class UpdateLicenciaRequest extends StoreLicenciaRequest
{
    /**
     * No se puede dejar la licencia con menos puestos de los que ya están en uso.
     * (En update la clave vacía significa "conservar la actual", ver LicenciaService::actualizar)
     */
    public function after(): array
    {
        return [
            function (Validator $validator) {
                $licencia = $this->route('licencia');
                $enUso = $licencia?->instalaciones()->count() ?? 0;

                if ((int) $this->input('cantidad_puestos') < $enUso) {
                    $validator->errors()->add(
                        'cantidad_puestos',
                        "Hay {$enUso} equipos usando esta licencia; no puedes dejar menos puestos."
                    );
                }
            },
        ];
    }
}
