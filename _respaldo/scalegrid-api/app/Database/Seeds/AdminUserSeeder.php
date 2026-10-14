<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;
use CodeIgniter\Shield\Entities\User;
use CodeIgniter\Shield\Models\UserModel;

/**
 * Crea el usuario administrador del panel (grupo `admin`) usando Shield.
 * Credenciales tomadas de .env (admin.email / admin.password) con valores por
 * defecto. Idempotente: no duplica si ya existe.
 *
 *   php spark db:seed AdminUserSeeder
 */
class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email    = env('admin.email', 'admin@scalegrid.studio');
        $password = env('admin.password', 'ChangeMe123!');
        $username = env('admin.username', 'admin');

        $users = model(UserModel::class);

        $user = $users->findByCredentials(['email' => $email]);

        if ($user === null) {
            $user = new User([
                'username' => $username,
                'email'    => $email,
                'password' => $password,
            ]);
            $users->save($user);
            $user = $users->findById($users->getInsertID());
            echo "Usuario admin creado: {$email}\n";
        } else {
            echo "El usuario admin ya existe: {$email}\n";
        }

        // Garantiza la pertenencia al grupo admin (idempotente).
        if (! $user->inGroup('admin')) {
            $user->addGroup('admin');
            echo "Grupo 'admin' asignado.\n";
        }

        echo "⚠  Cambia la contraseña por defecto en producción (admin.password en .env).\n";
    }
}
