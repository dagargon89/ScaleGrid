<?php

namespace App\Controllers\Api;

use App\Models\ArticleModel;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

class Articles extends ResourceController
{
    protected $modelName = ArticleModel::class;
    protected $format    = 'json';

    /**
     * GET /api/articles — lista de artículos publicados.
     */
    public function index(): ResponseInterface
    {
        return $this->respond([
            'data' => $this->model->published(),
        ]);
    }

    /**
     * GET /api/articles/{slug} — artículo por slug.
     */
    public function show($slug = null): ResponseInterface
    {
        $article = $this->model->findPublishedBySlug((string) $slug);

        if ($article === null) {
            return $this->failNotFound('Artículo no encontrado.');
        }

        return $this->respond(['data' => $article]);
    }
}
