<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactMessage extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly string $senderName,
        public readonly string $senderEmail,
        public readonly ?string $subjectLine,
        public readonly string $bodyText,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            // Remetente fixo (o e-mail do site); quem responde é quem
            // escreveu, via replyTo.
            from: new Address(config('mail.from.address'), config('mail.from.name')),
            // Responder vai direto para quem escreveu, sem passar pelo
            // endereço do remetente do site.
            replyTo: [new Address($this->senderEmail)],
            subject: $this->subjectLine ?: 'Nova mensagem pelo portfólio',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.contact',
            with: [
                'name' => $this->senderName,
                'email' => $this->senderEmail,
                'subject' => $this->subjectLine,
                // "message" é reservado pelo Laravel: nas views de e-mail
                // ele já traz o Illuminate\Mail\Message.
                'body' => $this->bodyText,
            ],
        );
    }
}
