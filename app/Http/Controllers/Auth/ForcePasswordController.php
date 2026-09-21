<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class ForcePasswordController extends Controller
{
    /**
     * Mostrar el formulario.
     */
    public function show()
    {
        return Inertia::render('auth/ForcePasswordChange');
    }

    /**
     * Actualizar la contraseña y quitar el flag.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'password' => ['required', 'confirmed', Password::min(8)],
            'password_confirmation' => ['required', 'same:password'],
        ], [
            'password.confirmed' => 'Las contraseñas no coinciden.',
            'password.min' => 'La contraseña debe tener al menos 8 caracteres.',
        ]);

        $user = $request->user();

        $user->update([
            'password' => Hash::make($validated['password']),
            'must_change_password' => false,
            'password_changed_at' => now(),
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Contraseña actualizada correctamente.',
        ]);

        return redirect()->route('dashboard');
    }
}