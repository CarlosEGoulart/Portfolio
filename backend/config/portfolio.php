<?php

return [

    /*
    |--------------------------------------------------------------------------
    | E-mail de destino do formulário de contato
    |--------------------------------------------------------------------------
    |
    | Endereço que recebe as mensagens enviadas pelo portfólio. Se não for
    | definido, usa o próprio remetente (MAIL_FROM_ADDRESS).
    |
    */

    'contact' => [
        'to' => env('MAIL_TO_ADDRESS', env('MAIL_FROM_ADDRESS')),
    ],

];
