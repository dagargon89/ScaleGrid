<?php

namespace App\Controllers\Api\Admin;

use App\Models\ContactModel;
use CodeIgniter\HTTP\ResponseInterface;

class Leads extends BaseAdminController
{
    protected $modelName = ContactModel::class;

    /** GET /api/admin/leads — todos los leads, más recientes primero. */
    public function index(): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        return $this->respond(['data' => $this->model->orderBy('created_at', 'DESC')->findAll()]);
    }

    public function show($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        $row = $this->model->find((int) $id);
        return $row ? $this->respond(['data' => $row]) : $this->failNotFound();
    }

    /** PATCH /api/admin/leads/{id} — actualiza el estado (new|read|archived). */
    public function update($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        if (! $this->model->find((int) $id)) {
            return $this->failNotFound();
        }

        $d      = $this->request->getJSON(true) ?: $this->request->getPost();
        $status = $d['status'] ?? null;
        if (! in_array($status, ['new', 'read', 'archived'], true)) {
            return $this->failValidationErrors('Estado inválido.');
        }

        $this->model->update((int) $id, ['status' => $status]);

        return $this->respond(['data' => $this->model->find((int) $id)]);
    }

    public function delete($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        if (! $this->model->find((int) $id)) {
            return $this->failNotFound();
        }
        $this->model->delete((int) $id);

        return $this->respondDeleted(['status' => 'ok']);
    }
}
