<?php

namespace App\Models;

use CodeIgniter\Model;

class ContactModel extends Model
{
    protected $table            = 'contacts';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = false;
    protected $useTimestamps = true;
    protected $dateFormat       = 'datetime';

    protected $allowedFields = [
        'name', 'company', 'email', 'service', 'budget', 'message', 'lang', 'ip_address', 'status',
    ];

    protected $validationRules = [
        'name'    => 'required|string|max_length[120]',
        'email'   => 'required|valid_email|max_length[190]',
        'company' => 'permit_empty|string|max_length[120]',
        'service' => 'permit_empty|string|max_length[80]',
        'budget'  => 'permit_empty|string|max_length[40]',
        'message' => 'required|string|max_length[5000]',
        'lang'    => 'permit_empty|in_list[es,en]',
    ];

    protected $validationMessages = [
        'email'   => ['valid_email' => 'El correo no es válido.'],
        'message' => ['required' => 'El mensaje es obligatorio.'],
    ];
}
