<?php

class JWT {
    private static $secret_key = "healthcare_futuristic_secret_2026"; // In production, move to env
    private static $alg = 'HS256';

    public static function encode($payload) {
        $header = json_encode(['typ' => 'JWT', 'alg' => self::$alg]);
        $header = self::base64UrlEncode($header);
        
        $payload = json_encode($payload);
        $payload = self::base64UrlEncode($payload);
        
        $signature = hash_hmac('sha256', "$header.$payload", self::$secret_key, true);
        $signature = self::base64UrlEncode($signature);
        
        return "$header.$payload.$signature";
    }

    public static function decode($token) {
        $parts = explode('.', $token);
        if (count($parts) !== 3) return false;

        list($header, $payload, $signature) = $parts;

        $valid_signature = hash_hmac('sha256', "$header.$payload", self::$secret_key, true);
        $valid_signature = self::base64UrlEncode($valid_signature);

        if ($signature !== $valid_signature) return false;

        $payload = self::base64UrlDecode($payload);
        return json_decode($payload, true);
    }

    private static function base64UrlEncode($data) {
        return str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($data));
    }

    private static function base64UrlDecode($data) {
        return base64_decode(str_replace(['-', '_'], ['+', '/'], $data));
    }
}
?>
