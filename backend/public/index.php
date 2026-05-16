<?php
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/DoctorController.php';
require_once __DIR__ . '/../controllers/AppointmentController.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

$request_uri = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

// Handle Preflight OPTIONS request
if ($method === 'OPTIONS') {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE, PUT");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    http_response_code(200);
    exit();
}

// Extract base path and query
$path = parse_url($request_uri, PHP_URL_PATH);
$parts = explode('/', trim($path, '/'));

// Simple Router
if ($parts[0] === 'api') {
    $resource = isset($parts[1]) ? $parts[1] : '';
    $action = isset($parts[2]) ? $parts[2] : '';

    // AUTH ROUTES
    if ($resource === 'auth') {
        $auth = new AuthController();
        if ($action === 'register' && $method === 'POST') {
            $auth->register();
        } elseif ($action === 'login' && $method === 'POST') {
            $auth->login();
        }
    }

    // DOCTOR ROUTES
    if ($resource === 'doctors') {
        $ctrl = new DoctorController();
        if ($method === 'GET') {
            if ($action && is_numeric($action)) {
                $ctrl->getById($action);
            } else {
                $ctrl->getAll();
            }
        }
    }

    // APPOINTMENT ROUTES
    if ($resource === 'appointments') {
        $user = AuthMiddleware::authenticate();
        $ctrl = new AppointmentController();
        
        if ($method === 'POST' && !$action) {
            $ctrl->create();
        } elseif ($method === 'GET' && $action === 'patient' && isset($parts[3])) {
            $ctrl->getByPatient($parts[3]);
        } elseif ($method === 'GET' && $action === 'doctor' && isset($parts[3])) {
            $ctrl->getByDoctor($parts[3]);
        } elseif ($method === 'PUT' && $action === 'status') {
            $ctrl->updateStatus();
        }
    }
}

Response::error("Route not found: " . $request_uri, 404);
?>
