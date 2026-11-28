<?php

return [

    'name' => env('APP_NAME', 'Carlos Goulart Portfolio Blog'),

    'env' => env('APP_ENV', 'production'),

    'debug' => (bool) env('APP_DEBUG', false),

    'url' => env('APP_URL', 'http://carlosgoulart.stream'),

    'key' => env('APP_KEY'),

    'cipher' => 'AES-256-CBC',

    'timezone' => 'America/Sao_Paulo',

    'locale' => 'pt_BR',

    'fallback_locale' => 'en',

    'maintenance' => [
        'driver' => 'file',
        'store' => 'file',
    ],

];
