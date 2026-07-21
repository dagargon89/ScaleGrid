<?php

namespace App\Controllers\Api;

use App\Models\PortfolioModel;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

class Portfolio extends ResourceController
{
    protected $modelName = PortfolioModel::class;
    protected $format    = 'json';

    /**
     * GET /api/portfolio — casos publicados.
     */
    public function index(): ResponseInterface
    {
        return $this->respond([
            'data' => $this->model->published(),
        ]);
    }

    /**
     * GET /api/portfolio/{slug} — caso por slug.
     */
    public function show($slug = null): ResponseInterface
    {
        $case = $this->model->findPublishedBySlug((string) $slug);

        if ($case === null) {
            return $this->failNotFound('Caso no encontrado.');
        }

        return $this->respond(['data' => $case]);
    }
}
