<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Resend, Postmark, AWS, and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    /*
    | Inicio de sesión con Microsoft Entra ID (Socialite + socialiteproviders/microsoft).
    | Los datos de la app los entrega TI al registrar Nexus en Entra ("App registrations").
    */
    'microsoft' => [
        'client_id' => env('MICROSOFT_CLIENT_ID'),
        'client_secret' => env('MICROSOFT_CLIENT_SECRET'),
        'redirect' => env('MICROSOFT_REDIRECT_URI'),
        // Tenant de la organización: solo cuentas del holding pueden entrar (no "common")
        'tenant' => env('MICROSOFT_TENANT_ID'),
        // Campos extra de /me: el DNI está en faxNumber; employeeType marca las cuentas genéricas
        'fields' => ['faxNumber', 'companyName', 'employeeType', 'accountEnabled', 'department'],
    ],

    // Correo por Microsoft Graph (MAIL_MAILER=graph). Usa la app de Entra del login salvo que se
    // indique otra; la app necesita el permiso de APLICACIÓN Mail.Send con consentimiento de admin.
    'graph_mail' => [
        'sender' => env('GRAPH_MAIL_SENDER'),
        'client_id' => env('GRAPH_MAIL_CLIENT_ID', env('MICROSOFT_CLIENT_ID')),
        'client_secret' => env('GRAPH_MAIL_CLIENT_SECRET', env('MICROSOFT_CLIENT_SECRET')),
        'tenant' => env('GRAPH_MAIL_TENANT_ID', env('MICROSOFT_TENANT_ID')),
    ],

    // Directorio de Microsoft Graph para sincronizar usuarios (usuarios:sincronizar-entra). Usa la
    // app de Entra del login con el permiso de APLICACIÓN User.Read.All (y GroupMember.Read.All si
    // los roles salen de los grupos). Las URL se cambian solo para apuntar a la API simulada.
    'microsoft_graph' => [
        'url' => rtrim((string) env('GRAPH_API_URL', 'https://graph.microsoft.com'), '/'),
        'token_url' => rtrim((string) env('GRAPH_TOKEN_URL', 'https://login.microsoftonline.com'), '/'),
    ],

    // API de RR.HH. (datos oficiales de las personas por DNI). Sin URL, Nexus no la consulta.
    'rrhh' => [
        'url' => rtrim((string) env('RRHH_API_URL', ''), '/'),
        'token' => env('RRHH_API_TOKEN'),
    ],

    // Avisos de la mesa de ayuda a un canal de Teams (Workflows: "cuando se recibe una solicitud webhook")
    'teams' => [
        'webhook' => env('TEAMS_WEBHOOK_URL'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
