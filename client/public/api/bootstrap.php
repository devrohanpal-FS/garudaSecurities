<?php
declare(strict_types=1);

/**
 * Shared configuration loader for Garuda Security Services PHP API endpoints.
 * Checks (in priority order):
 * 1. Process / LiteSpeed / Apache environment variables (getenv, $_ENV, $_SERVER)
 * 2. Local non-committed PHP config files:
 *    - <domain-root>/garuda-config.php (outside public_html — survives Git redeploys)
 *    - <public_html>/config.local.php
 *    - <public_html>/api/config.local.php
 */
function garuda_find_config_file(): ?string {
    $candidates = [
        dirname(__DIR__, 2) . '/garuda-config.php',
        dirname(__DIR__, 2) . '/config.local.php',
        dirname(__DIR__) . '/config.local.php',
        __DIR__ . '/config.local.php',
    ];
    foreach ($candidates as $path) {
        if (is_file($path) && is_readable($path)) {
            return $path;
        }
    }
    return null;
}

function garuda_load_config(): array {
    $configFile = garuda_find_config_file();
    $fileCfg = $configFile ? (require $configFile) : [];
    if (!is_array($fileCfg)) {
        $fileCfg = [];
    }

    $get = static function (string $key, $default = '') use ($fileCfg) {
        $envVal = getenv($key);
        if ($envVal !== false && trim((string)$envVal) !== '') {
            return trim((string)$envVal);
        }
        if (isset($_ENV[$key]) && trim((string)$_ENV[$key]) !== '') {
            return trim((string)$_ENV[$key]);
        }
        if (isset($_SERVER[$key]) && is_string($_SERVER[$key]) && trim($_SERVER[$key]) !== '') {
            return trim($_SERVER[$key]);
        }
        if (array_key_exists($key, $fileCfg) && $fileCfg[$key] !== '' && $fileCfg[$key] !== null) {
            return is_string($fileCfg[$key]) ? trim($fileCfg[$key]) : $fileCfg[$key];
        }
        return $default;
    };

    return [
        '_configFileFound' => $configFile !== null,
        'SMTP_HOST' => (string)$get('SMTP_HOST', 'smtp.gmail.com'),
        'SMTP_PORT' => (int)$get('SMTP_PORT', 465),
        'SMTP_USER' => (string)$get('SMTP_USER', ''),
        'SMTP_PASS' => preg_replace('/\s+/', '', (string)$get('SMTP_PASS', '')) ?? '',
        'CONTACT_EMAIL' => (string)$get('CONTACT_EMAIL', 'garudasecurityservices2026@gmail.com'),
        'FROM_NAME' => (string)$get('FROM_NAME', 'Garuda Security Services'),
        'SEND_CUSTOMER_THANK_YOU' => filter_var($get('SEND_CUSTOMER_THANK_YOU', true), FILTER_VALIDATE_BOOLEAN),
        'GOOGLE_PROFILE_URL' => (string)$get('GOOGLE_PROFILE_URL', 'https://share.google/c4AbkUCrvzEUIKk1A'),
        'GOOGLE_PLACE_ID' => (string)$get('GOOGLE_PLACE_ID', ''),
        'GOOGLE_PLACES_API_KEY' => (string)$get('GOOGLE_PLACES_API_KEY', ''),
    ];
}

function garuda_missing_smtp_keys(array $cfg): array {
    $placeholders = [
        'your_app_password_here',
        'YOUR_APP_PASSWORD',
        'your_gmail_app_password_here',
        'REPLACE_WITH_NEW_16_CHAR_GMAIL_APP_PASSWORD',
    ];
    $missing = [];
    if ($cfg['SMTP_HOST'] === '') $missing[] = 'SMTP_HOST';
    if ($cfg['SMTP_USER'] === '') $missing[] = 'SMTP_USER';
    if ($cfg['SMTP_PASS'] === '' || in_array($cfg['SMTP_PASS'], $placeholders, true)) {
        $missing[] = 'SMTP_PASS';
    }
    return $missing;
}

function garuda_is_smtp_configured(array $cfg): bool {
    return count(garuda_missing_smtp_keys($cfg)) === 0;
}
