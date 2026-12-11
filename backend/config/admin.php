<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Credenciais do administrador
    |--------------------------------------------------------------------------
    |
    | Lidas do .env via config() para funcionar com `php artisan config:cache`.
    | Sem valores padrão: se estiverem ausentes, o login falha fechado.
    |
    */

    'email' => env('ADMIN_EMAIL'),

    'password' => env('ADMIN_PASSWORD'),

];
