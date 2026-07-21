<?php

namespace App\Models;

use CodeIgniter\Model;

class ArticleModel extends Model
{
    protected $table            = 'articles';
    protected $primaryKey       = 'id';
    protected $useAutoIncrement = true;
    protected $returnType       = 'array';
    protected $useSoftDeletes   = false;
    protected $useTimestamps = true;
    protected $dateFormat       = 'datetime';

    protected $allowedFields = [
        'slug', 'category', 'author', 'read_min',
        'title_es', 'title_en', 'excerpt_es', 'excerpt_en',
        'body_es', 'body_en', 'is_published', 'published_at',
    ];

    protected $validationRules = [
        // `id` needs a rule because it's used as a placeholder in is_unique below.
        'id'       => 'permit_empty|is_natural',
        'slug'     => 'required|alpha_dash|max_length[190]|is_unique[articles.slug,id,{id}]',
        'title_es' => 'required|max_length[220]',
        'read_min' => 'permit_empty|is_natural',
    ];

    /** Published articles, newest first. */
    public function published(): array
    {
        return $this->where('is_published', 1)
            ->orderBy('published_at', 'DESC')
            ->findAll();
    }

    public function findPublishedBySlug(string $slug): ?array
    {
        return $this->where('is_published', 1)
            ->where('slug', $slug)
            ->first();
    }
}
