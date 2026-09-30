<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Notifications\DatabaseNotification;

/**
 * Campana de notificaciones de la cabecera. Cada usuario solo ve y marca las suyas.
 */
class NotificacionController extends Controller
{
    private const RECIENTES = 20;

    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'sin_leer' => $user->unreadNotifications()->count(),
            'notificaciones' => $user->notifications()
                ->latest()
                ->limit(self::RECIENTES)
                ->get()
                ->map(fn (DatabaseNotification $n) => [
                    'id' => $n->id,
                    ...$n->data,
                    'leida' => $n->read_at !== null,
                    'created_at' => $n->created_at?->toIso8601String(),
                ]),
        ]);
    }

    public function marcarLeida(Request $request, string $notificacion): JsonResponse
    {
        $request->user()->notifications()->whereKey($notificacion)->firstOrFail()->markAsRead();

        return response()->json(['sin_leer' => $request->user()->unreadNotifications()->count()]);
    }

    public function marcarTodas(Request $request): JsonResponse
    {
        $request->user()->unreadNotifications()->update(['read_at' => now()]);

        return response()->json(['sin_leer' => 0]);
    }
}
