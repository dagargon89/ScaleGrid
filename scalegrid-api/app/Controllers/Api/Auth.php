<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

/**
 * API authentication for the admin panel using Shield access tokens.
 */
class Auth extends ResourceController
{
    protected $format = 'json';

    /**
     * POST /api/auth/login — valida credenciales y devuelve un access token.
     */
    public function login(): ResponseInterface
    {
        $data     = $this->request->getJSON(true) ?: $this->request->getPost();
        $email    = trim((string) ($data['email'] ?? ''));
        $password = (string) ($data['password'] ?? '');

        if ($email === '' || $password === '') {
            return $this->failValidationErrors('Correo y contraseña son obligatorios.');
        }

        $result = auth()->check(['email' => $email, 'password' => $password]);

        if (! $result->isOK()) {
            return $this->failUnauthorized('Credenciales incorrectas.');
        }

        $user = $result->extraInfo();

        // Solo usuarios del grupo admin pueden entrar al panel.
        if (! $user->inGroup('admin')) {
            return $this->failForbidden('Tu cuenta no tiene acceso al panel.');
        }

        $token = $user->generateAccessToken('admin-panel');

        return $this->respond([
            'token' => $token->raw_token,
            'user'  => [
                'id'       => $user->id,
                'email'    => $email,
                'username' => $user->username,
            ],
        ]);
    }

    /**
     * POST /api/auth/logout — revoca los tokens del usuario autenticado.
     * (Protegido por el filtro `tokens`.)
     */
    public function logout(): ResponseInterface
    {
        $user = auth()->user();
        if ($user !== null) {
            $user->revokeAllAccessTokens();
        }

        return $this->respondDeleted(['status' => 'ok']);
    }

    /**
     * GET /api/auth/me — datos del usuario autenticado.
     */
    public function me(): ResponseInterface
    {
        $user = auth()->user();
        if ($user === null) {
            return $this->failUnauthorized();
        }

        return $this->respond([
            'user' => [
                'id'       => $user->id,
                'email'    => $user->email,
                'username' => $user->username,
            ],
        ]);
    }
}
