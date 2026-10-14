<?php

namespace App\Controllers\Api\Admin;

use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

/**
 * Base for admin endpoints. Auth (Bearer token) is enforced by the `tokens`
 * filter on the route group; this base adds an admin-group guard.
 */
abstract class BaseAdminController extends ResourceController
{
    protected $format = 'json';

    /** Returns a 403 response if the current user is not an admin, else null. */
    protected function requireAdmin(): ?ResponseInterface
    {
        $user = auth()->user();
        if ($user === null || ! $user->inGroup('admin')) {
            return $this->failForbidden('Requiere permisos de administrador.');
        }

        return null;
    }
}
