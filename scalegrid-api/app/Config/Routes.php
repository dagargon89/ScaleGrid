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

    // Autenticación del panel (Shield access tokens)
    $routes->post('auth/login', 'Auth::login');
    $routes->post('auth/logout', 'Auth::logout', ['filter' => 'tokens']);
    $routes->get('auth/me', 'Auth::me', ['filter' => 'tokens']);
});

// ── Admin API (protegido por Bearer token) ───────────────────────────────────
$routes->group('api/admin', ['namespace' => 'App\Controllers\Api\Admin', 'filter' => 'tokens'], static function ($routes) {
    $routes->get('articles', 'Articles::index');
    $routes->get('articles/(:num)', 'Articles::show/$1');
    $routes->post('articles', 'Articles::create');
    $routes->put('articles/(:num)', 'Articles::update/$1');
    $routes->patch('articles/(:num)', 'Articles::update/$1');
    $routes->delete('articles/(:num)', 'Articles::delete/$1');

    $routes->get('portfolio', 'Portfolio::index');
    $routes->get('portfolio/(:num)', 'Portfolio::show/$1');
    $routes->post('portfolio', 'Portfolio::create');
    $routes->put('portfolio/(:num)', 'Portfolio::update/$1');
    $routes->patch('portfolio/(:num)', 'Portfolio::update/$1');
    $routes->delete('portfolio/(:num)', 'Portfolio::delete/$1');

    $routes->get('leads', 'Leads::index');
    $routes->get('leads/(:num)', 'Leads::show/$1');
    $routes->patch('leads/(:num)', 'Leads::update/$1');
    $routes->put('leads/(:num)', 'Leads::update/$1');
    $routes->delete('leads/(:num)', 'Leads::delete/$1');
});
