<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store, no-cache, must-revalidate');

function garuda_load_config(): array {
    $localFile = __DIR__ . '/config.local.php';
    $fileCfg = is_file($localFile) ? (require $localFile) : [];
    if (!is_array($fileCfg)) {
        $fileCfg = [];
    }

    $get = static function (string $key, $default = '') use ($fileCfg) {
        $envVal = getenv($key);
        if ($envVal !== false && trim((string)$envVal) !== '') {
            return trim((string)$envVal);
        }
        if (array_key_exists($key, $fileCfg) && $fileCfg[$key] !== '' && $fileCfg[$key] !== null) {
            return is_string($fileCfg[$key]) ? trim($fileCfg[$key]) : $fileCfg[$key];
        }
        return $default;
    };

    return [
        'SMTP_HOST' => (string)$get('SMTP_HOST', 'smtp.gmail.com'),
        'SMTP_PORT' => (int)$get('SMTP_PORT', 465),
        'SMTP_USER' => (string)$get('SMTP_USER', ''),
        'SMTP_PASS' => preg_replace('/\s+/', '', (string)$get('SMTP_PASS', '')),
        'CONTACT_EMAIL' => (string)$get('CONTACT_EMAIL', 'garudasecurityservices2026@gmail.com'),
        'FROM_NAME' => (string)$get('FROM_NAME', 'Garuda Security Services'),
        'SEND_CUSTOMER_THANK_YOU' => filter_var($get('SEND_CUSTOMER_THANK_YOU', true), FILTER_VALIDATE_BOOLEAN),
    ];
}

function garuda_is_smtp_configured(array $cfg): bool {
    if ($cfg['SMTP_HOST'] === '' || $cfg['SMTP_USER'] === '' || $cfg['SMTP_PASS'] === '') {
        return false;
    }
    $placeholders = [
        'your_app_password_here',
        'YOUR_APP_PASSWORD',
        'your_gmail_app_password_here',
        'REPLACE_WITH_NEW_16_CHAR_GMAIL_APP_PASSWORD',
    ];
    return !in_array($cfg['SMTP_PASS'], $placeholders, true);
}

$cfg = garuda_load_config();

echo json_encode([
    'status' => 'OK',
    'service' => 'Garuda Security Services PHP Enquiry API',
    'emailConfigured' => garuda_is_smtp_configured($cfg),
    'smtpHost' => $cfg['SMTP_HOST'],
    'smtpPort' => $cfg['SMTP_PORT'],
    'timestamp' => gmdate('c'),
], JSON_UNESCAPED_SLASHES);
