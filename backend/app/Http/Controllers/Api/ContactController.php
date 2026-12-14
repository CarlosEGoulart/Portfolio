<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactMessageRequest;
use App\Mail\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class ContactController extends Controller
{
    /**
     * Recebe a mensagem do formulário de contato e envia por e-mail.
     */
    public function __invoke(ContactMessageRequest $request): JsonResponse
    {
        $data = $request->validated();
        $destination = config('portfolio.contact.to');

        // Honeypot preenchido = bot: responde como se tivesse dado certo,
        // mas não envia nada (e não revela que foi bloqueado).
        if (! empty($data['website'])) {
            return response()->json([
                'message' => 'Mensagem recebida. Obrigado!',
            ], 202);
        }

        if (blank($destination)) {
            Log::error('Formulário de contato sem destinatário: defina MAIL_TO_ADDRESS no .env.');

            return response()->json([
                'message' => 'Não foi possível enviar a mensagem agora. Tente novamente mais tarde ou fale comigo por e-mail.',
            ], 503);
        }

        try {
            Mail::to($destination)->send(
                new ContactMessage(
                    senderName: $data['name'],
                    senderEmail: $data['email'],
                    subjectLine: $data['subject'] ?? null,
                    bodyText: $data['message'],
                )
            );
        } catch (Throwable $exception) {
            // A mensagem não pode se perder: o erro fica registrado e o
            // visitante recebe uma resposta com o e-mail para contato.
            Log::error('Falha ao enviar a mensagem do formulário de contato.', [
                'exception' => $exception,
                'email' => $data['email'],
            ]);

            return response()->json([
                'message' => 'Não foi possível enviar a mensagem agora. Tente novamente mais tarde ou fale comigo por e-mail.',
            ], 503);
        }

        return response()->json([
            'message' => 'Mensagem enviada. Obrigado!',
        ], 202);
    }
}
