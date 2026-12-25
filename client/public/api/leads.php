<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store, no-cache, must-revalidate');

$allowedOrigins = [
    'https://garudasecurityservices.in',
    'https://www.garudasecurityservices.in',
];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed. Use POST.']);
    exit;
}

function garuda_respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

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

function garuda_normalize_mobile(string $raw): string {
    $digits = preg_replace('/\D+/', '', $raw) ?? '';
    if (strlen($digits) === 12 && strpos($digits, '91') === 0) {
        return substr($digits, 2);
    }
    if (strlen($digits) === 11 && strpos($digits, '0') === 0) {
        return substr($digits, 1);
    }
    return $digits;
}

function garuda_clean_header(string $value): string {
    return trim(str_replace(["\r", "\n"], ' ', $value));
}

function garuda_escape(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function garuda_smtp_read($socket): string {
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $response;
}

function garuda_smtp_expect($socket, array $codes, string $stage): string {
    $resp = garuda_smtp_read($socket);
    $code = (int)substr($resp, 0, 3);
    if (!in_array($code, $codes, true)) {
        throw new RuntimeException("SMTP {$stage} failed (code {$code})");
    }
    return $resp;
}

function garuda_smtp_command($socket, string $cmd, array $expectedCodes, string $stage): string {
    fwrite($socket, $cmd . "\r\n");
    return garuda_smtp_expect($socket, $expectedCodes, $stage);
}

function garuda_send_smtp_mail(
    array $cfg,
    string $toEmail,
    string $subject,
    string $htmlBody,
    string $replyTo = ''
): void {
    $host = $cfg['SMTP_HOST'];
    $port = $cfg['SMTP_PORT'];
    $useImplicitSsl = ($port === 465);
    $target = ($useImplicitSsl ? 'ssl://' : 'tcp://') . $host . ':' . $port;

    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
        ],
    ]);

    $socket = @stream_socket_client($target, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
    if (!$socket) {
        throw new RuntimeException("SMTP connection failed ({$errno})");
    }

    stream_set_timeout($socket, 15);
    $domain = $_SERVER['SERVER_NAME'] ?? 'garudasecurityservices.in';

    try {
        garuda_smtp_expect($socket, [220], 'greeting');
        garuda_smtp_command($socket, "EHLO {$domain}", [250], 'EHLO');

        if (!$useImplicitSsl) {
            garuda_smtp_command($socket, 'STARTTLS', [220], 'STARTTLS');
            $cryptoOk = @stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($cryptoOk !== true) {
                throw new RuntimeException('SMTP STARTTLS negotiation failed');
            }
            garuda_smtp_command($socket, "EHLO {$domain}", [250], 'EHLO after TLS');
        }

        garuda_smtp_command($socket, 'AUTH LOGIN', [334], 'AUTH LOGIN');
        garuda_smtp_command($socket, base64_encode($cfg['SMTP_USER']), [334], 'AUTH USER');
        garuda_smtp_command($socket, base64_encode($cfg['SMTP_PASS']), [235], 'AUTH PASS');

        $fromEmail = $cfg['SMTP_USER'];
        garuda_smtp_command($socket, "MAIL FROM:<{$fromEmail}>", [250], 'MAIL FROM');
        garuda_smtp_command($socket, "RCPT TO:<{$toEmail}>", [250, 251], 'RCPT TO');
        garuda_smtp_command($socket, 'DATA', [354], 'DATA');

        $encodedSubject = '=?UTF-8?B?' . base64_encode(garuda_clean_header($subject)) . '?=';
        $fromName = garuda_clean_header($cfg['FROM_NAME']);
        $headers = [
            'Date: ' . date('r'),
            "From: \"{$fromName}\" <{$fromEmail}>",
            "To: <{$toEmail}>",
            "Subject: {$encodedSubject}",
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];
        if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . garuda_clean_header($replyTo);
        }

        // Dot-stuffing not needed for base64 body
        $payload = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody));
        fwrite($socket, $payload . "\r\n.\r\n");
        garuda_smtp_expect($socket, [250], 'message body');
        fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

function garuda_rate_limit_check(string $ip, string $mobile, string $service): ?array {
    $dir = sys_get_temp_dir() . '/garuda_leads_guard';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    if (!is_dir($dir) || !is_writable($dir)) {
        return null;
    }

    $now = time();

    // Per-IP: max 10 requests per 15 minutes
    $ipFile = $dir . '/ip_' . hash('sha256', $ip) . '.json';
    $ipHits = is_file($ipFile) ? json_decode((string)@file_get_contents($ipFile), true) : [];
    if (!is_array($ipHits)) {
        $ipHits = [];
    }
    $ipHits = array_values(array_filter($ipHits, static fn ($t) => is_int($t) && ($now - $t) < 900));
    if (count($ipHits) >= 10) {
        return ['status' => 429, 'message' => 'Too many enquiries submitted. Please wait a few minutes or call +91 87662 69731.'];
    }

    // Duplicate check: same mobile + service within 2 minutes
    $dupKey = hash('sha256', $mobile . '|' . strtolower($service));
    $dupFile = $dir . '/dup_' . $dupKey . '.txt';
    if (is_file($dupFile)) {
        $lastTs = (int)@file_get_contents($dupFile);
        if (($now - $lastTs) < 120) {
            return ['status' => 429, 'message' => 'We just received this enquiry. Our team will reach out shortly, or call +91 87662 69731.'];
        }
    }

    $ipHits[] = $now;
    @file_put_contents($ipFile, json_encode($ipHits), LOCK_EX);
    @file_put_contents($dupFile, (string)$now, LOCK_EX);
    return null;
}

// Parse JSON body
$rawBody = file_get_contents('php://input') ?: '';
if (strlen($rawBody) > 65536) {
    garuda_respond(413, ['success' => false, 'message' => 'Request payload too large.']);
}
$body = json_decode($rawBody, true);
if (!is_array($body)) {
    garuda_respond(400, ['success' => false, 'message' => 'Invalid JSON request body.']);
}

// Honeypot check
if (trim((string)($body['website'] ?? $body['honeypot'] ?? '')) !== '') {
    garuda_respond(400, ['success' => false, 'message' => 'Invalid submission detected.']);
}

$name = trim((string)($body['name'] ?? ''));
$rawPhone = trim((string)($body['phone'] ?? ''));
$email = strtolower(trim((string)($body['email'] ?? '')));
$city = trim((string)($body['city'] ?? ''));
$service = trim((string)($body['service'] ?? ''));
$propertyType = trim((string)($body['propertyType'] ?? ''));
$message = trim((string)($body['message'] ?? ''));
$sourcePage = substr(trim((string)($body['sourcePage'] ?? '/')), 0, 200);
$requireEmail = !empty($body['requireEmail']);

if (mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    garuda_respond(400, ['success' => false, 'message' => 'Please enter a valid full name (2 to 100 characters).']);
}

$mobile10 = garuda_normalize_mobile($rawPhone);
if (!preg_match('/^[6-9]\d{9}$/', $mobile10)) {
    garuda_respond(400, ['success' => false, 'message' => 'Please enter a valid 10-digit Indian mobile number.']);
}

if ($requireEmail && $email === '') {
    garuda_respond(400, ['success' => false, 'message' => 'Email address is required.']);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    garuda_respond(400, ['success' => false, 'message' => 'Please enter a valid email address.']);
}

if ($city === '' || mb_strlen($city) > 80) {
    garuda_respond(400, ['success' => false, 'message' => 'Please select your city or location.']);
}
if ($service === '' || mb_strlen($service) > 120) {
    garuda_respond(400, ['success' => false, 'message' => 'Please select the service required.']);
}
if ($propertyType === '' || mb_strlen($propertyType) > 60) {
    garuda_respond(400, ['success' => false, 'message' => 'Please select your property type.']);
}
if (mb_strlen($message) > 2000) {
    garuda_respond(400, ['success' => false, 'message' => 'Project description must be under 2000 characters.']);
}

$cfg = garuda_load_config();
if (!garuda_is_smtp_configured($cfg)) {
    garuda_respond(503, [
        'success' => false,
        'code' => 'EMAIL_NOT_CONFIGURED',
        'message' => 'Enquiry email service is not configured yet on the server. Please call or WhatsApp +91 87662 69731 directly.',
    ]);
}

$clientIp = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$limitErr = garuda_rate_limit_check($clientIp, $mobile10, $service);
if ($limitErr !== null) {
    garuda_respond($limitErr['status'], ['success' => false, 'message' => $limitErr['message']]);
}

$ist = new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata'));
$timestampIst = $ist->format('d M Y, h:i A') . ' IST';

$safeName = garuda_escape($name);
$safePhone = garuda_escape('+91 ' . $mobile10);
$safeEmail = $email !== '' ? garuda_escape($email) : 'Not provided';
$safeCity = garuda_escape($city);
$safeProperty = garuda_escape($propertyType);
$safeService = garuda_escape($service);
$safeMessage = $message !== '' ? nl2br(garuda_escape($message)) : 'No additional description provided.';
$safeSource = garuda_escape($sourcePage);
$safeTime = garuda_escape($timestampIst);

$adminHtml = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Customer Enquiry</title></head>
<body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
    <div style="background:#0f172a;padding:20px 24px;color:#ffffff;">
      <h2 style="margin:0;font-size:20px;">New Customer Enquiry – Garuda Security Services</h2>
      <p style="margin:6px 0 0;font-size:12px;color:#cbd5e1;">Received on {$safeTime}</p>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;color:#475569;width:160px;"><strong>Full Name:</strong></td><td style="padding:8px 0;">{$safeName}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>Mobile Number:</strong></td><td style="padding:8px 0;"><a href="tel:+91{$mobile10}" style="color:#dc2626;text-decoration:none;font-weight:bold;">{$safePhone}</a></td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>Email Address:</strong></td><td style="padding:8px 0;">{$safeEmail}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>City / Location:</strong></td><td style="padding:8px 0;">{$safeCity}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>Property Type:</strong></td><td style="padding:8px 0;">{$safeProperty}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>Service Required:</strong></td><td style="padding:8px 0;"><strong>{$safeService}</strong></td></tr>
        <tr><td style="padding:8px 0;color:#475569;"><strong>Source Page:</strong></td><td style="padding:8px 0;">{$safeSource}</td></tr>
      </table>
      <div style="margin-top:16px;padding:14px;background:#f8fafc;border-left:4px solid #dc2626;border-radius:6px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:bold;color:#475569;">Project Description</p>
        <p style="margin:0;font-size:14px;line-height:1.5;">{$safeMessage}</p>
      </div>
    </div>
  </div>
</body>
</html>
HTML;

try {
    garuda_send_smtp_mail(
        $cfg,
        $cfg['CONTACT_EMAIL'],
        'New Customer Enquiry – Garuda Security Services',
        $adminHtml,
        $email
    );
} catch (Throwable $e) {
    error_log('[Garuda Leads API] SMTP failure: ' . $e->getMessage());
    garuda_respond(502, [
        'success' => false,
        'code' => 'EMAIL_DELIVERY_FAILED',
        'message' => 'Could not deliver your enquiry email right now. Please call or WhatsApp +91 87662 69731 directly.',
    ]);
}

// Optional customer thank-you confirmation (non-blocking)
if ($cfg['SEND_CUSTOMER_THANK_YOU'] && $email !== '') {
    $customerHtml = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Thank You</title></head>
<body style="margin:0;padding:24px;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
    <div style="background:#0f172a;padding:20px 24px;color:#ffffff;">
      <h2 style="margin:0;font-size:18px;">Thank You for Contacting Garuda Security Services</h2>
    </div>
    <div style="padding:24px;font-size:14px;line-height:1.6;">
      <p>Hi <strong>{$safeName}</strong>,</p>
      <p>We received your enquiry for <strong>{$safeService}</strong> in <strong>{$safeCity}</strong>. Our engineering team will call you on <strong>{$safePhone}</strong> shortly to discuss requirements and schedule a site survey.</p>
      <p style="margin-top:16px;">Need urgent help? Call or WhatsApp us directly at <strong>+91 87662 69731</strong>.</p>
      <p style="color:#64748b;font-size:12px;margin-top:20px;">Garuda Security Services • E-70, DCM Colony, Nathupura, Delhi - 110084</p>
    </div>
  </div>
</body>
</html>
HTML;
    try {
        garuda_send_smtp_mail(
            $cfg,
            $email,
            'Thank You for Your Enquiry – Garuda Security Services',
            $customerHtml
        );
    } catch (Throwable $e) {
        error_log('[Garuda Leads API] Customer confirmation skipped: ' . $e->getMessage());
    }
}

garuda_respond(200, [
    'success' => true,
    'message' => 'Enquiry Sent Successfully',
]);
