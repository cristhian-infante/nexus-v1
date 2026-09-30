<?php

namespace App\Http\Requests\Solicitudes;

use App\Models\Solicitud;
use App\Models\SolicitudCorreo;
use App\Models\SolicitudEquipo;
use App\Models\SolicitudIa;
use App\Models\SolicitudSap;
use App\Models\SolicitudSiga;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreSolicitudRequest extends FormRequest
{
    private const BLOQUES = ['correo', 'siga', 'sap', 'ia', 'equipo'];

    // El permiso se valida en SolicitudController (policy create)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'para_quien' => ['required', Rule::in(array_keys(Solicitud::PARA_QUIEN))],
            'persona_nombre' => ['required_if:para_quien,ingreso_nuevo', 'nullable', 'string', 'max:150'],
            'fecha_ingreso' => ['nullable', 'date'],
            'documento' => ['nullable', 'string', 'max:20'],
            'cargo' => ['nullable', 'string', 'max:150'],
            'empresa_id' => ['nullable', 'integer', Rule::exists('empresas', 'id')],
            // Para uno mismo el área sale del AD; solo se elige en un ingreso nuevo (o si el AD no coincide)
            'area_id' => ['required_if:para_quien,ingreso_nuevo', 'nullable', 'integer', Rule::exists('areas', 'id')->where('estado', true)],
            'sede_id' => ['nullable', 'integer', Rule::exists('sedes', 'id')],
            'supervisor' => ['nullable', 'string', 'max:150'],
            'contacto' => ['nullable', 'string', 'max:150'],
            'canal_notificacion' => ['required', Rule::in(array_keys(Solicitud::CANALES))],

            'correo' => ['nullable', 'array'],
            'correo.tipo' => ['required_with:correo', Rule::in(array_keys(SolicitudCorreo::TIPOS))],
            'correo.licencias' => ['nullable', 'array'],
            'correo.licencias.*' => ['distinct', Rule::in(array_keys(SolicitudCorreo::LICENCIAS))],
            'correo.detalle' => ['nullable', 'string', 'max:2000'],

            'siga' => ['nullable', 'array'],
            'siga.empresas' => ['required_with:siga', 'array', 'min:1'],
            'siga.empresas.*' => ['integer', Rule::exists('empresas', 'id')->where('aplica_siga', true)],
            'siga.accesos' => ['required_with:siga', 'array', 'min:1'],
            'siga.accesos.*.modulo_siga_id' => ['required', 'integer', 'distinct', Rule::exists('modulos_siga', 'id')->where('estado', true)],
            'siga.accesos.*.permiso' => ['required', Rule::in(array_keys(SolicitudSiga::PERMISOS))],
            'siga.detalle' => ['nullable', 'string', 'max:2000'],

            'sap' => ['nullable', 'array'],
            'sap.empresas' => ['required_with:sap', 'array', 'min:1'],
            'sap.empresas.*' => ['integer', Rule::exists('empresas', 'id')->where('aplica_sap', true)],
            'sap.modo' => ['required_with:sap', Rule::in(array_keys(SolicitudSap::MODOS))],
            'sap.detalle' => ['nullable', 'string', 'max:2000'],

            'ia' => ['nullable', 'array'],
            ...collect(SolicitudIa::HERRAMIENTAS)->keys()->mapWithKeys(fn ($h) => ["ia.{$h}" => ['boolean']])->all(),
            'ia.detalle' => ['nullable', 'string', 'max:2000'],

            'equipo' => ['nullable', 'array'],
            ...collect(SolicitudEquipo::EQUIPOS)->keys()->mapWithKeys(fn ($e) => ["equipo.{$e}" => ['boolean']])->all(),
            'equipo.telefonia' => ['nullable', Rule::in(array_keys(SolicitudEquipo::TELEFONIA))],
            'equipo.detalle' => ['nullable', 'string', 'max:2000'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator) {
                $bloques = array_filter(self::BLOQUES, fn (string $b) => ! empty($this->input($b)));
                if ($bloques === []) {
                    $validator->errors()->add('bloques', 'Elige al menos una cosa para pedir.');
                }

                if (! empty($this->input('ia')) && ! collect(SolicitudIa::HERRAMIENTAS)->keys()->contains(fn ($h) => $this->boolean("ia.{$h}"))) {
                    $validator->errors()->add('ia', 'Marca al menos una herramienta de IA.');
                }

                $equipo = $this->input('equipo');
                if (! empty($equipo)
                    && ! collect(SolicitudEquipo::EQUIPOS)->keys()->contains(fn ($e) => $this->boolean("equipo.{$e}"))
                    && ($equipo['telefonia'] ?? 'ninguna') === 'ninguna') {
                    $validator->errors()->add('equipo', 'Marca al menos un equipo o la telefonía que necesita.');
                }
            },
        ];
    }

    public function messages(): array
    {
        return [
            'persona_nombre.required_if' => 'Escribe el nombre de la persona que ingresa.',
            'area_id.required_if' => 'Elige el área de quien ingresa: de ella salen quienes aprueban.',
            'siga.empresas.required_with' => 'Elige al menos una empresa para SIGA.',
            'siga.accesos.required_with' => 'Agrega al menos un módulo de SIGA.',
            'siga.accesos.*.modulo_siga_id.distinct' => 'Hay un módulo de SIGA repetido.',
            'sap.empresas.required_with' => 'Elige al menos una sociedad para SAP.',
        ];
    }
}
