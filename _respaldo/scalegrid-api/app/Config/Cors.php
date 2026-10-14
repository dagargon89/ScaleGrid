<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

/**
 * Cross-Origin Resource Sharing (CORS) configuration.
 *
 * Allowed origins are read from the `app.allowedOrigins` env var (comma
 * separated) so the frontend host can change per environment without code
 * changes. Applied globally via the `cors` filter (see Config\Filters).
 */
class Cors extends BaseConfig
{
    public array $default = [
        'allowedOrigins'         => [],
        'allowedOriginsPatterns' => [],
        'supportsCredentials'    => false,
        'allowedHeaders'         => ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
        'exposedHeaders'         => [],
        'allowedMethods'         => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        'maxAge'                 => 7200,
    ];

    public function __construct()
    {
        parent::__construct();

        $origins = env('app.allowedOrigins', 'http://localhost:5173');
        $this->default['allowedOrigins'] = array_values(array_filter(
            array_map('trim', explode(',', (string) $origins))
        ));
    }
}
