<?php
/**
 * Copy this file to config.local.php on Hostinger inside public_html/api/
 * (NEVER commit config.local.php to Git.)
 *
 * You can also provide these values as server environment variables instead.
 */

return [
    'SMTP_HOST' => 'smtp.gmail.com',
    'SMTP_PORT' => 465, // 465 (SSL) recommended on shared hosting, or 587 (STARTTLS)
    'SMTP_USER' => 'garudasecurityservices2026@gmail.com',
    'SMTP_PASS' => 'REPLACE_WITH_NEW_16_CHAR_GMAIL_APP_PASSWORD',
    'CONTACT_EMAIL' => 'garudasecurityservices2026@gmail.com',
    'FROM_NAME' => 'Garuda Security Services',
    'SEND_CUSTOMER_THANK_YOU' => true,

    // Optional: Live Google Business Profile Reviews via Google Places API (New)
    'GOOGLE_PROFILE_URL' => 'https://share.google/c4AbkUCrvzEUIKk1A',
    'GOOGLE_PLACE_ID' => 'REPLACE_WITH_GOOGLE_PLACE_ID',
    'GOOGLE_PLACES_API_KEY' => 'REPLACE_WITH_GOOGLE_PLACES_API_KEY',
];
