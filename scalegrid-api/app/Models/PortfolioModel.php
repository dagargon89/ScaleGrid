<?php

namespace App\Models;

use CodeIgniter\Model;

class PortfolioModel extends Model
{
    protected $table            = 'portfolio_cases';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = false;
    protected $useTimestamps = true;
    protected $dateFormat       = 'datetime';

    protected $allowedFields = [
        'slug', 'category', 'client', 'year', 'cover',
        'title_es', 'title_en', 'summary_es', 'summary_en',
        'challenge_es', 'challenge_en', 'solution_es', 'solution_en',
        'results_es', 'results_en', 'stack',
        'metric1_val', 'metric1_es', 'metric1_en',
        'metric2_val', 'metric2_es', 'metric2_en',
        'sort_order', 'is_published',
    ];

    // JSON columns are stored/returned as PHP arrays.
    protected array $casts = [
        'results_es' => 'json-array',
        'results_en' => 'json-array',
        'stack'      => 'json-array',
    ];

    protected $validationRules = [
        // `id` needs a rule because it's used as a placeholder in is_unique below.
        'id'       => 'permit_empty|is_natural',
        'slug'     => 'required|alpha_dash|max_length[190]|is_unique[portfolio_cases.slug,id,{id}]',
        'client'   => 'required|max_length[120]',
        'title_es' => 'required|max_length[220]',
    ];

    public function published(): array
    {
        return $this->where('is_published', 1)
            ->orderBy('sort_order', 'ASC')
            ->orderBy('id', 'ASC')
            ->findAll();
    }

    public function findPublishedBySlug(string $slug): ?array
    {
        return $this->where('is_published', 1)
            ->where('slug', $slug)
            ->first();
    }
}
