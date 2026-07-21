<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */

// Health check
$routes->get('/', static function () {
    return service('response')
        ->setJSON(['status' => 'ok', 'service' => 'scalegrid-api', 'version' => 'v1']);
});

// ── API v1 ──────────────────────────────────────────────────────────────────
$routes->group('api', ['namespace' => 'App\Controllers\Api'], static function ($routes) {
    // Preflight CORS: deja que el filtro `cors` responda a los OPTIONS.
    $routes->options('(:any)', static fn() => service('response')->setStatusCode(204));

    // Leads / contacto
    $routes->post('contacts', 'Contacts::create');

    // Blog
    $routes->get('articles', 'Articles::index');
    $routes->get('articles/(:segment)', 'Articles::show/$1');

    // Portafolio
    $routes->get('portfolio', 'Portfolio::index');
    $routes->get('portfolio/(:segment)', 'Portfolio::show/$1');
});
