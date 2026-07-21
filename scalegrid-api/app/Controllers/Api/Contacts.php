<?php

namespace App\Controllers\Api;

use App\Models\ContactModel;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

class Contacts extends ResourceController
{
    protected $modelName = ContactModel::class;
    protected $format    = 'json';

    /**
     * POST /api/contacts — recibe un lead del formulario de contacto.
     */
    public function create(): ResponseInterface
    {
        // Acepta tanto JSON como form-encoded.
        $data = $this->request->getJSON(true);
        if (empty($data)) {
            $data = $this->request->getPost();
        }

        $data = is_array($data) ? $data : [];
        $lang = $data['lang'] ?? 'es';

        $payload = [
            'name'       => trim((string) ($data['name'] ?? '')),
            'company'    => trim((string) ($data['company'] ?? '')) ?: null,
            'email'      => trim((string) ($data['email'] ?? '')),
            'service'    => trim((string) ($data['service'] ?? '')) ?: null,
            'budget'     => trim((string) ($data['budget'] ?? '')) ?: null,
            'message'    => trim((string) ($data['message'] ?? '')),
            'lang'       => in_array($lang, ['es', 'en'], true) ? $lang : 'es',
            'ip_address' => $this->request->getIPAddress(),
            'status'     => 'new',
        ];

        if (! $this->model->insert($payload)) {
            return $this->failValidationErrors($this->model->errors());
        }

        $this->notify($payload);

        return $this->respondCreated([
            'status'  => 'ok',
            'message' => 'Solicitud recibida. Te contactaremos en menos de 24 h.',
        ]);
    }

    /**
     * Envía un aviso por email del nuevo lead. Es best-effort: si el correo no
     * está configurado o falla, se registra en el log pero NO rompe la respuesta.
     */
    private function notify(array $lead): void
    {
        $to = env('contact.notifyTo');
        if (empty($to)) {
            return;
        }

        try {
            $email = service('email');
            $email->setTo($to);
            if (! empty($lead['email'])) {
                $email->setReplyTo($lead['email'], $lead['name'] ?? '');
            }
            $email->setSubject('Nuevo lead — ' . ($lead['name'] ?: 'sin nombre'));
            $email->setMessage(
                "Nuevo mensaje desde el sitio:\n\n" .
                'Nombre: ' . ($lead['name'] ?? '') . "\n" .
                'Empresa: ' . ($lead['company'] ?? '-') . "\n" .
                'Correo: ' . ($lead['email'] ?? '') . "\n" .
                'Servicio: ' . ($lead['service'] ?? '-') . "\n" .
                'Presupuesto: ' . ($lead['budget'] ?? '-') . "\n" .
                'Idioma: ' . ($lead['lang'] ?? 'es') . "\n\n" .
                "Mensaje:\n" . ($lead['message'] ?? '')
            );
            $email->send();
        } catch (\Throwable $e) {
            log_message('error', 'No se pudo enviar el aviso de lead: ' . $e->getMessage());
        }
    }
}
