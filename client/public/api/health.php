<?php
declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store, no-cache, must-revalidate');

$cfg = garuda_load_config();
$missing = garuda_missing_smtp_keys($cfg);

echo json_encode([
    'status' => 'OK',
    'service' => 'Garuda Security Services PHP Enquiry API',
    'emailConfigured' => count($missing) === 0,
    'configFileFound' => (bool)$cfg['_configFileFound'],
    'missingKeys' => $missing,
    'smtpHost' => $cfg['SMTP_HOST'],
    'smtpPort' => $cfg['SMTP_PORT'],
    'googleReviewsConfigured' => (
        $cfg['GOOGLE_PLACE_ID'] !== '' &&
        $cfg['GOOGLE_PLACES_API_KEY'] !== '' &&
        $cfg['GOOGLE_PLACE_ID'] !== 'REPLACE_WITH_GOOGLE_PLACE_ID' &&
        $cfg['GOOGLE_PLACES_API_KEY'] !== 'REPLACE_WITH_GOOGLE_PLACES_API_KEY'
    ),
    'timestamp' => gmdate('c'),
], JSON_UNESCAPED_SLASHES);
