<?php

namespace Tests\Feature\Auth;

use RuntimeException;
use Tests\TestCase;

class LoginTest extends TestCase
{
    private function configureAdmin(): void
    {
        config([
            'admin.email' => 'admin@example.com',
            'admin.password' => 'secret-password',
        ]);
    }

    public function test_login_page_renders(): void
    {
        $this->get('/admin/login')->assertOk();
    }

    public function test_login_fails_with_wrong_credentials(): void
    {
        $this->configureAdmin();

        $response = $this->from('/admin/login')->post('/admin/login', [
            'email' => 'admin@example.com',
            'password' => 'errada',
        ]);

        $response->assertRedirect('/admin/login')
            ->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_login_succeeds_with_valid_credentials(): void
    {
        $this->configureAdmin();

        $response = $this->from('/admin/login')->post('/admin/login', [
            'email' => 'admin@example.com',
            'password' => 'secret-password',
        ]);

        $response->assertRedirect(route('admin.posts.index'))
            ->assertSessionHas('admin_authenticated', true);
    }

    public function test_login_fails_closed_when_credentials_are_not_configured(): void
    {
        config(['admin.email' => null, 'admin.password' => null]);

        $this->withoutExceptionHandling();
        $this->expectException(RuntimeException::class);

        $this->post('/admin/login', [
            'email' => 'admin@example.com',
            'password' => 'qualquer',
        ]);
    }

    public function test_admin_area_requires_authentication(): void
    {
        $this->get('/admin/posts')->assertRedirect(route('admin.login'));
    }
}
