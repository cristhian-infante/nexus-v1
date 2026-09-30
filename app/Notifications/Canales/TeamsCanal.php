<?php

namespace App\Notifications\Canales;

use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Http;

/**
 * Publica una tarjeta en un canal de Teams por webhook (Workflows de Power Automate).
 * La URL llega por Notification::route('teams', $url).
 */
class TeamsCanal
{
    public function send(object $notifiable, Notification $notification): void
    {
        $url = $notifiable->routeNotificationFor('teams', $notification);
        if (! $url || ! method_exists($notification, 'toTeams')) {
            return;
        }

        Http::timeout(10)->post($url, $notification->toTeams($notifiable))->throw();
    }
}
