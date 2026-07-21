<?php

declare(strict_types=1);

namespace Config;

use CodeIgniter\Shield\Config\Auth as ShieldAuth;

/**
 * Shield authentication configuration.
 *
 * Extends Shield's defaults; session + access token authenticators are enabled
 * out of the box. The admin panel authenticates via access tokens (Bearer).
 * Override any property here if you need to customize Shield behavior.
 */
class Auth extends ShieldAuth
{
    // Using framework defaults. Add overrides here as needed, e.g. $views,
    // $redirects, $passwordValidators, $minimumPasswordLength, etc.
}
