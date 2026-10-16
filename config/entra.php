<?php

/*
|--------------------------------------------------------------------------
| Integración con Microsoft Entra ID
|--------------------------------------------------------------------------
|
| Credenciales de la aplicación: config/services.php (clave "microsoft").
| Aquí van las reglas de Nexus: si se entra solo con Microsoft, cómo se
| traducen los grupos de Entra a roles y qué cuentas no son personas.
|
*/

return [

    // Solo se entra con Microsoft: el login con contraseña queda cerrado para todos
    'login_habilitado' => (bool) env('ENTRA_LOGIN_HABILITADO', false),

    /*
    | Roles desde Entra: roles de aplicación de gestion-ti (claim "roles", lo que se usa) o
    | grupos (claim "groups"). Apagado por defecto: si en Entra aún no se asignaron los roles,
    | llegaría una lista vacía y todos quedarían como Empleado (incluidos los de TI).
    | Encender solo cuando TI haya asignado los roles a todo el equipo.
    */
    'sincronizar_roles' => (bool) env('ENTRA_SINCRONIZAR_ROLES', false),

    // Valor del rol de aplicación (o Object ID / nombre de grupo) → rol de Nexus.
    // En .env como JSON: ENTRA_GRUPOS_ROLES='{"Nexus.JefeTI":"Jefe TI","Nexus.GerenteTI":"Gerente TI"}'
    'grupos_roles' => json_decode((string) env('ENTRA_GRUPOS_ROLES', '{}'), true) ?: [],

    // Sincronización diaria de usuarios desde Microsoft Graph (usuarios:sincronizar-entra).
    // También se puede correr a mano desde Seguridad → Usuarios.
    'sincronizacion_programada' => (bool) env('ENTRA_SINCRONIZACION_PROGRAMADA', false),

    // Rol para quien no pertenece a ningún grupo mapeado
    'rol_por_defecto' => env('ENTRA_ROL_POR_DEFECTO', 'Empleado'),

    // Valores de "Tipo de empleado" (employeeType) que identifican cuentas genéricas: garitas,
    // buzones, áreas. Pueden iniciar sesión, pero nunca se vinculan a una persona.
    'tipos_cuenta_generica' => array_values(array_filter(array_map(
        fn (string $tipo): string => mb_strtolower(trim($tipo)),
        explode(',', (string) env('ENTRA_TIPOS_CUENTA_GENERICA', 'generica,genérica'))
    ))),

    // Red de seguridad mientras TI marca las cuentas: correos que nunca se vinculan a una persona
    'cuentas_excluidas' => array_values(array_filter(array_map(
        fn (string $correo): string => strtolower(trim($correo)),
        explode(',', (string) env('ENTRA_CUENTAS_EXCLUIDAS', ''))
    ))),

];
