<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PostController;
use Illuminate\Support\Facades\Route;

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{slug}', [PostController::class, 'show']);

// Formulário de contato: envio de e-mail.
// throttle:5,1 = no máximo 5 mensagens por minuto por IP.
Route::post('/contact', ContactController::class)->middleware('throttle:5,1');
