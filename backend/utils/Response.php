<?php

class Response {
    public static function send($data, $status = 200) {
        header("Access-Control-Allow-Origin: *");
        header("Content-Type: application/json; charset=UTF-8");
        header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE, PUT");
        header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
        
        http_response_code($status);
        echo json_encode($data);
        exit();
    }

    public static function error($message, $status = 400) {
        self::send(["error" => $message], $status);
    }

    public static function success($message, $data = [], $status = 200) {
        self::send(["message" => $message, "data" => $data], $status);
    }
}
?>
