<?php

namespace App\Services\Seguridad;

use RuntimeException;

/**
 * La cuenta de Microsoft es válida, pero no puede entrar a Nexus (deshabilitada, inactiva,
 * eliminada o en conflicto). El mensaje se muestra tal cual en la pantalla de login.
 */
class CuentaEntraRechazada extends RuntimeException {}
