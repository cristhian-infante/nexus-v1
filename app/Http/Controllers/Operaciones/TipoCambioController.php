<?php

namespace App\Http\Controllers\Operaciones;

use App\Http\Controllers\Controller;
use App\Models\TipoCambio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class TipoCambioController extends Controller
{
   public function quickStore(Request $request)
    {
        $validated = $request->validate([
            'fecha'  => ['required', 'date', Rule::unique('tipo_cambio', 'fecha')->where('estado', true)],
            'compra' => 'required|numeric|min:0',
            'venta'  => 'required|numeric|min:0|gte:compra',
        ], [
            'fecha.unique' => 'Ya existe un tipo de cambio activo para esta fecha.',
            'venta.gte'    => 'El valor de venta debe ser mayor o igual al de compra.',
        ]);

        $tipoCambio = TipoCambio::create([
            'fecha'      => $validated['fecha'],
            'compra'     => $validated['compra'],
            'venta'      => $validated['venta'],
            'estado'     => true,
            'creado_por' => Auth::id(),
        ]);

        return response()->json([
            'success' => true,
            'data'    => [
                'id'     => $tipoCambio->id,
                'label'  => "C: {$tipoCambio->compra} / V: {$tipoCambio->venta}",
            ],
        ], 201);
    }
}