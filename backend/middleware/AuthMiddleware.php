<?php
require_once __DIR__ . '/../utils/JWT.php';
require_once __DIR__ . '/../utils/Response.php';

class AuthMiddleware {
    public static function authenticate() {
        $headers = getallheaders();
        $authHeader = isset($headers['Authorization']) ? $headers['Authorization'] : (isset($headers['authorization']) ? $headers['authorization'] : null);

        if (!$authHeader) {
            Response::error("No token provided", 401);
        }

        $token = str_replace('Bearer ', '', $authHeader);
        $decoded = JWT::decode($token);

        if (!$decoded) {
            Response::error("Invalid or expired token", 401);
        }

        return $decoded;
    }

    public static function authorize($roles = []) {
        $user = self::authenticate();
        if (!in_array($user['role'], $roles)) {
            Response::error("Unauthorized access", 403);
        }
        return $user;
    }
}
?>
