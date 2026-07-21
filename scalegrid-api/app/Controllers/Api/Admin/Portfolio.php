<?php

namespace App\Controllers\Api\Admin;

use App\Models\PortfolioModel;
use CodeIgniter\HTTP\ResponseInterface;

class Portfolio extends BaseAdminController
{
    protected $modelName = PortfolioModel::class;

    public function index(): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        return $this->respond(['data' => $this->model->orderBy('sort_order', 'ASC')->orderBy('id', 'ASC')->findAll()]);
    }

    public function show($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        $row = $this->model->find((int) $id);
        return $row ? $this->respond(['data' => $row]) : $this->failNotFound();
    }

    public function create(): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        $id = $this->model->insert($this->payload());
        if ($id === false) {
            return $this->failValidationErrors($this->model->errors());
        }

        return $this->respondCreated(['data' => $this->model->find($id)]);
    }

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

    public function delete($id = null): ResponseInterface
    {
        if ($r = $this->requireAdmin()) return $r;

        if (! $this->model->find((int) $id)) {
            return $this->failNotFound();
        }
        $this->model->delete((int) $id);

        return $this->respondDeleted(['status' => 'ok']);
    }

    private function payload(): array
    {
        $d = $this->request->getJSON(true) ?: $this->request->getPost();
        $d = is_array($d) ? $d : [];

        $out    = [];
        $string = ['slug', 'category', 'client', 'year', 'cover', 'title_es', 'title_en',
            'summary_es', 'summary_en', 'challenge_es', 'challenge_en', 'solution_es', 'solution_en',
            'metric1_val', 'metric1_es', 'metric1_en', 'metric2_val', 'metric2_es', 'metric2_en'];
        foreach ($string as $k) {
            if (array_key_exists($k, $d)) {
                $out[$k] = $d[$k];
            }
        }
        // JSON arrays: el Model los castea a json-array automáticamente.
        foreach (['results_es', 'results_en', 'stack'] as $k) {
            if (array_key_exists($k, $d)) {
                $out[$k] = is_array($d[$k]) ? $d[$k] : array_values(array_filter(array_map('trim', explode("\n", (string) $d[$k]))));
            }
        }
        if (array_key_exists('sort_order', $d)) {
            $out['sort_order'] = (int) $d['sort_order'];
        }
        if (array_key_exists('is_published', $d)) {
            $out['is_published'] = (int) (bool) $d['is_published'];
        }

        return $out;
    }
}
