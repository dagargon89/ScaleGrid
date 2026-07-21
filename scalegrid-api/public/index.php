<?php

use CodeIgniter\Boot;
use Config\Paths;

/*
 *---------------------------------------------------------------
 * BOOTSTRAP THE APPLICATION
 *---------------------------------------------------------------
 * This process sets up the path constants, loads and registers
 * our autoloader, along with Composer's, loads our constants
 * and fires up an environment-specific bootstrapping.
 */

// Location of the framework bootstrap file.
error_reporting(E_ALL & ~E_DEPRECATED);

define('FCPATH', __DIR__ . DIRECTORY_SEPARATOR);

// Load our paths config file.
$pathsConfig = FCPATH . '../app/Config/Paths.php';
require realpath($pathsConfig) ?: $pathsConfig;

$paths = new Paths();

// Location of the framework bootstrap file.
require $paths->systemDirectory . '/Boot.php';

exit(Boot::bootWeb($paths));
