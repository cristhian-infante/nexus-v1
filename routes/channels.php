<?php

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

// ============================================================
// MESA DE AYUDA (App\Events\TicketActualizado)
// ============================================================

// Un ticket: quien puede verlo (reportó o TI)
Broadcast::channel('tickets.{ticket}', function (User $user, Ticket $ticket) {
    return $user->can('view', $ticket);
});

// Notas internas de un ticket: solo TI
Broadcast::channel('tickets.{ticket}.ti', function (User $user, Ticket $ticket) {
    return $user->can('verNotasInternas', $ticket);
});

// Bandeja de TI
Broadcast::channel('soporte.tickets', function (User $user) {
    return $user->can('soporte.tickets.ver-todos');
});
