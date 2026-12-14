<?php

return [

    /*
    |--------------------------------------------------------------------------
    | E-mail de destino do formulário de contato
    |--------------------------------------------------------------------------
    |
    | Endereço que recebe as mensagens enviadas pelo portfólio. A ordem de
    | resolução é: MAIL_TO_ADDRESS, MAIL_FROM_ADDRESS e, por último, o
    | e-mail público do site. O fallback final existe para que uma
    | configuração incompleta do .env nunca deixe o formulário sem
    | destinatário (o erro apareceria só no momento do envio).
    |
    */

    'contact' => [
        'to' => env('MAIL_TO_ADDRESS')
            ?: env('MAIL_FROM_ADDRESS')
            ?: 'goulart193@gmail.com',
    ],

];
