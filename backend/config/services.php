<?php

return [
    'supabase' => [
        'url' => env('SUPABASE_URL', 'https://wuuzjzhnotwwjiivazuw.supabase.co'),
        'key' => env('SUPABASE_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1dXpqemhub3R3d2ppaXZhenV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5NTczMzksImV4cCI6MjA5OTUzMzMzOX0.upZizlwewWQla8jY9NJ1LDmNBVDgn2mI2GcivhNayr0'),
    ],

    'google_vision' => [
        'credentials_path' => env('GOOGLE_VISION_CREDENTIALS_PATH', storage_path('app/private/google/vision-credentials.json')),
        'credentials_base64' => env('GOOGLE_VISION_CREDENTIALS_BASE64'),
    ],

    'openai' => [
        'api_key' => env('OPENAI_API_KEY'),
        'api_url' => env('OPENAI_API_URL', 'https://api.openai.com/v1'),
        'model' => env('OPENAI_MODEL', 'gpt-5.6'),
        'timeout' => (int) env('OPENAI_TIMEOUT', 20),
    ],

    'donations' => [
        'integration_token' => env('DONATION_INTEGRATION_TOKEN'),
    ],

    'donation_tracking' => [
        'supabase_url' => env('ALUMNI_TRACKING_SUPABASE_URL'),
        'service_role_key' => env('ALUMNI_TRACKING_SUPABASE_SERVICE_ROLE_KEY'),
    ],

    'osas_supply_incidents' => [
        'intake_token' => env('OSAS_TO_PCMS_TOKEN'),
        'callback_url' => env('OSAS_CALLBACK_URL'),
        'callback_token' => env('OSAS_CALLBACK_TOKEN'),
    ],

    'osas_clinic_forwards' => [
        'url' => env('OSAS_SUPABASE_URL'),
        'service_role_key' => env('OSAS_SUPABASE_SERVICE_ROLE_KEY'),
    ],
];
