<?php

namespace Config;

/**
 * Holds the paths that are used by the system to locate the main directories,
 * app, system, writable and tests. The system directory points at the
 * framework installed via Composer (vendor/codeigniter4/framework/system).
 */
class Paths
{
    /**
     * The path to the application directory.
     */
    public string $appDirectory = __DIR__ . '/..';

    /**
     * The path to the system directory (Composer-installed framework).
     */
    public string $systemDirectory = __DIR__ . '/../../vendor/codeigniter4/framework/system';

    /**
     * The path to the writable directory.
     */
    public string $writableDirectory = __DIR__ . '/../../writable';

    /**
     * The path to the tests directory.
     */
    public string $testsDirectory = __DIR__ . '/../../tests';

    /**
     * The path to the view directory.
     */
    public string $viewDirectory = __DIR__ . '/../Views';
}
