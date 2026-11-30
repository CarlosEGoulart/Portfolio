<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Session;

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

        $user = User::where('email', $validated['email'])->first();

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            return back()->withErrors([
                'email' => 'Credenciais inválidas.',
            ])->onlyInput('email');
        }

        Session::put('admin_authenticated', true);
        Session::put('admin_email', $user->email);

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
