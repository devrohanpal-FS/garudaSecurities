<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: public, max-age=1800');

function garuda_reviews_load_config(): array {
    $localFile = __DIR__ . '/config.local.php';
    $fileCfg = is_file($localFile) ? (require $localFile) : [];
    if (!is_array($fileCfg)) {
        $fileCfg = [];
    }

    $get = static function (string $key, string $default = '') use ($fileCfg): string {
        $envVal = getenv($key);
        if ($envVal !== false && trim((string)$envVal) !== '') {
            return trim((string)$envVal);
        }
        if (isset($fileCfg[$key]) && is_string($fileCfg[$key]) && trim($fileCfg[$key]) !== '') {
            return trim($fileCfg[$key]);
        }
        return $default;
    };

    return [
        'GOOGLE_PROFILE_URL' => $get('GOOGLE_PROFILE_URL', 'https://share.google/c4AbkUCrvzEUIKk1A'),
        'GOOGLE_PLACE_ID' => $get('GOOGLE_PLACE_ID', ''),
        'GOOGLE_PLACES_API_KEY' => $get('GOOGLE_PLACES_API_KEY', ''),
    ];
}

function garuda_reviews_configured(array $cfg): bool {
    if ($cfg['GOOGLE_PLACE_ID'] === '' || $cfg['GOOGLE_PLACES_API_KEY'] === '') {
        return false;
    }
    $placeholders = [
        'REPLACE_WITH_GOOGLE_PLACE_ID',
        'REPLACE_WITH_GOOGLE_PLACES_API_KEY',
    ];
    if (in_array($cfg['GOOGLE_PLACE_ID'], $placeholders, true)) {
        return false;
    }
    if (in_array($cfg['GOOGLE_PLACES_API_KEY'], $placeholders, true)) {
        return false;
    }
    return true;
}

$cfg = garuda_reviews_load_config();
if (!garuda_reviews_configured($cfg)) {
    echo json_encode([
        'configured' => false,
        'googleProfileUrl' => $cfg['GOOGLE_PROFILE_URL'],
        'reviews' => [],
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

$cacheTtlSeconds = 12 * 3600;
$cacheFile = sys_get_temp_dir() . '/garuda_google_reviews_' . hash('sha256', $cfg['GOOGLE_PLACE_ID']) . '.json';

if (is_file($cacheFile) && (time() - (int)filemtime($cacheFile)) < $cacheTtlSeconds) {
    $cached = @file_get_contents($cacheFile);
    if ($cached !== false && $cached !== '') {
        echo $cached;
        exit;
    }
}

$placeId = rawurlencode($cfg['GOOGLE_PLACE_ID']);
$url = "https://places.googleapis.com/v1/places/{$placeId}?fields=displayName,rating,userRatingCount,googleMapsUri,reviews&languageCode=en";

$rawJson = false;
$httpCode = 0;

if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => [
            'X-Goog-Api-Key: ' . $cfg['GOOGLE_PLACES_API_KEY'],
            'Accept: application/json',
        ],
    ]);
    $rawJson = curl_exec($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
} else {
    $context = stream_context_create([
        'http' => [
            'method' => 'GET',
            'timeout' => 10,
            'header' => "X-Goog-Api-Key: {$cfg['GOOGLE_PLACES_API_KEY']}\r\nAccept: application/json\r\n",
        ],
    ]);
    $rawJson = @file_get_contents($url, false, $context);
    if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
        $httpCode = (int)$m[1];
    }
}

if ($rawJson === false || $httpCode < 200 || $httpCode >= 300) {
    if (is_file($cacheFile)) {
        $stale = @file_get_contents($cacheFile);
        if ($stale !== false && $stale !== '') {
            echo $stale;
            exit;
        }
    }
    echo json_encode([
        'configured' => true,
        'error' => true,
        'message' => 'Could not refresh Google reviews right now.',
        'googleProfileUrl' => $cfg['GOOGLE_PROFILE_URL'],
        'reviews' => [],
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

$data = json_decode((string)$rawJson, true);
if (!is_array($data)) {
    echo json_encode([
        'configured' => true,
        'error' => true,
        'googleProfileUrl' => $cfg['GOOGLE_PROFILE_URL'],
        'reviews' => [],
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

$reviews = [];
foreach (($data['reviews'] ?? []) as $idx => $rev) {
    $author = $rev['authorAttribution'] ?? [];
    $textObj = $rev['text'] ?? ($rev['originalText'] ?? []);
    $reviewText = trim((string)($textObj['text'] ?? ''));
    if ($reviewText === '') {
        continue;
    }
    $reviews[] = [
        'id' => 'g-rev-' . $idx,
        'name' => trim((string)($author['displayName'] ?? 'Google User')),
        'avatar' => trim((string)($author['photoUri'] ?? '')),
        'profileUrl' => trim((string)($author['uri'] ?? $cfg['GOOGLE_PROFILE_URL'])),
        'rating' => max(1, min(5, (int)round((float)($rev['rating'] ?? 5)))),
        'review' => $reviewText,
        'relativeTime' => trim((string)($rev['relativePublishTimeDescription'] ?? 'Google Review')),
        'publishTime' => trim((string)($rev['publishTime'] ?? '')),
        'source' => 'Google',
    ];
}

$responsePayload = json_encode([
    'configured' => true,
    'source' => 'google_places_api',
    'displayName' => (string)($data['displayName']['text'] ?? 'Garuda Security Services'),
    'rating' => isset($data['rating']) ? round((float)$data['rating'], 1) : null,
    'totalReviews' => isset($data['userRatingCount']) ? (int)$data['userRatingCount'] : count($reviews),
    'googleProfileUrl' => (string)($data['googleMapsUri'] ?? $cfg['GOOGLE_PROFILE_URL']),
    'reviews' => $reviews,
    'cachedAt' => gmdate('c'),
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

@file_put_contents($cacheFile, $responsePayload, LOCK_EX);
echo $responsePayload;
