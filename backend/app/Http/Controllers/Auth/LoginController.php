<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use RuntimeException;

class LoginController extends Controller
{
    public function showLogin()
    {
        return view('auth.login');
    }

    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $adminEmail = config('admin.email');
        $adminPassword = config('admin.password');

        if (! is_string($adminEmail) || $adminEmail === ''
            || ! is_string($adminPassword) || $adminPassword === '') {
            throw new RuntimeException(
                'Credenciais do administrador não configuradas (ADMIN_EMAIL/ADMIN_PASSWORD).'
            );
        }

        if (! hash_equals($adminEmail, $validated['email'])
            || ! hash_equals($adminPassword, $validated['password'])) {
            return back()->withErrors([
                'email' => 'Credenciais inválidas.',
            ])->onlyInput('email');
        }

        Session::put('admin_authenticated', true);
        Session::put('admin_email', $validated['email']);

        return redirect()->route('admin.posts.index')
            ->with('success', 'Bem-vindo, administrador.');
    }

    public function logout(Request $request)
    {
        Session::forget('admin_authenticated');
        Session::forget('admin_email');

        return redirect()->route('admin.login')
            ->with('success', 'Desconectado com sucesso.');
    }
}
