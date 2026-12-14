<?php

namespace Tests\Feature\Api;

use App\Mail\ContactMessage;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Tests\TestCase;

class ContactTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config(['portfolio.contact.to' => 'goulart193@gmail.com']);
    }

    public function test_it_sends_the_message_by_email(): void
    {
        Mail::fake();

        $response = $this->postJson('/api/contact', [
            'name' => 'Recrutadora',
            'email' => 'recrutadora@empresa.com',
            'subject' => 'Oportunidade de estágio',
            'message' => 'Olá! Gostaria de conversar sobre uma oportunidade.',
        ]);

        $response->assertAccepted()
            ->assertJsonPath('message', 'Mensagem enviada. Obrigado!');

        Mail::assertSent(ContactMessage::class, function (ContactMessage $mail): bool {
            return $mail->hasTo('goulart193@gmail.com')
                && $mail->hasFrom(config('mail.from.address'))
                && $mail->envelope()->replyTo[0]->address === 'recrutadora@empresa.com'
                && $mail->envelope()->subject === 'Oportunidade de estágio'
                && $mail->senderName === 'Recrutadora'
                && $mail->bodyText === 'Olá! Gostaria de conversar sobre uma oportunidade.';
        });
    }

    public function test_it_uses_a_default_subject_when_it_is_empty(): void
    {
        Mail::fake();

        $this->postJson('/api/contact', [
            'name' => 'Recrutadora',
            'email' => 'recrutadora@empresa.com',
            'message' => 'Olá! Gostaria de conversar sobre uma oportunidade.',
        ])->assertAccepted();

        Mail::assertSent(ContactMessage::class, fn (ContactMessage $mail): bool => $mail->envelope()->subject === 'Nova mensagem pelo portfólio');
    }

    public function test_it_validates_the_payload(): void
    {
        Mail::fake();

        $this->postJson('/api/contact', [
            'name' => 'A',
            'email' => 'nao-e-email',
            'message' => 'curta',
        ])->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'message']);

        Mail::assertNothingSent();
    }

    public function test_it_does_not_send_anything_when_the_honeypot_is_filled(): void
    {
        Mail::fake();

        $this->postJson('/api/contact', [
            'name' => 'Bot',
            'email' => 'bot@spam.com',
            'message' => 'Compre backlinks baratos no meu site.',
            'website' => 'https://spam.com',
        ])->assertAccepted();

        Mail::assertNothingSent();
    }

    public function test_it_returns_a_friendly_error_when_the_delivery_fails(): void
    {
        Mail::shouldReceive('to')->once()->andThrow(new RuntimeException('SMTP fora do ar'));

        $this->postJson('/api/contact', [
            'name' => 'Recrutadora',
            'email' => 'recrutadora@empresa.com',
            'message' => 'Olá! Gostaria de conversar sobre uma oportunidade.',
        ])
            ->assertStatus(503)
            ->assertJsonPath('message', 'Não foi possível enviar a mensagem agora. Tente novamente mais tarde ou fale comigo por e-mail.');
    }

    public function test_the_destination_falls_back_to_the_sender_address(): void
    {
        // MAIL_TO_ADDRESS vazio não pode deixar o formulário sem
        // destinatário: o e-mail do remetente entra como reserva.
        config(['portfolio.contact.to' => config('mail.from.address')]);

        Mail::fake();

        $this->postJson('/api/contact', [
            'name' => 'Recrutadora',
            'email' => 'recrutadora@empresa.com',
            'message' => 'Olá! Gostaria de conversar sobre uma oportunidade.',
        ])->assertAccepted();

        Mail::assertSent(ContactMessage::class, fn (ContactMessage $mail): bool => $mail->hasTo(config('mail.from.address')));
    }
}
