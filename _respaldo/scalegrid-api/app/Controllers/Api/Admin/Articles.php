<?php

namespace App\Controllers\Api\Admin;

use App\Models\ArticleModel;
use CodeIgniter\HTTP\ResponseInterface;

class Articles extends BaseAdminController
{
    protected $modelName = ArticleModel::class;

    /** GET /api/admin/articles — todos (incluye borradores). */
    public function index(): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        return $this->respond(['data' => $this->model->orderBy('id', 'DESC')->findAll()]);
    }

    /** GET /api/admin/articles/{id} */
    public function show($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        $row = $this->model->find((int) $id);
        return $row ? $this->respond(['data' => $row]) : $this->failNotFound();
    }

    /** POST /api/admin/articles */
    public function create(): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        $data = $this->payload();
        $id   = $this->model->insert($data);
        if ($id === false) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respondCreated(['data' => $this->model->find($id)]);
    }

    /** PUT/PATCH /api/admin/articles/{id} */
    public function update($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        if (! $this->model->find((int) $id)) {
            return $this->failNotFound();
        }
        // Include the id so the is_unique[...,id,{id}] rule ignores this row.
        $data = $this->payload() + ['id' => (int) $id];
        if (! $this->model->update((int) $id, $data)) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respond(['data' => $this->model->find((int) $id)]);
    }

    /** DELETE /api/admin/articles/{id} */
    public function delete($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        if (! $this->model->find((int) $id)) {
            return $this->failNotFound();
        }
        $this->model->delete((int) $id);

        return $this->respondDeleted(['status' => 'ok']);
    }

    /** Whitelist and normalize incoming fields. */
    private function payload(): array
    {
        $d = $this->request->getJSON(true) ?: $this->request->getPost();
        $d = is_array($d) ? $d : [];

        $out = [];
        foreach (['slug', 'category', 'author', 'title_es', 'title_en', 'excerpt_es', 'excerpt_en', 'body_es', 'body_en'] as $k) {
            if (array_key_exists($k, $d)) {
                $out[$k] = $d[$k];
            }
        }
        if (array_key_exists('read_min', $d)) {
            $out['read_min'] = (int) $d['read_min'];
        }
        if (array_key_exists('is_published', $d)) {
            $out['is_published'] = (int) (bool) $d['is_published'];
            $out['published_at'] = $out['is_published'] ? ($d['published_at'] ?? date('Y-m-d H:i:s')) : null;
        }

        return $out;
    }
}
