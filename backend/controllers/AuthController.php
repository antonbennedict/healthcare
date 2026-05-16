<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../utils/JWT.php';

class AuthController {
    private $db;
    private $user;

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
        $this->user = new User($this->db);
    }

    public function register() {
        $data = json_decode(file_get_contents("php://input"));

        if (!isset($data->email) || !isset($data->password) || !isset($data->role) || !isset($data->full_name)) {
            Response::error("Missing registration data");
        }

        $this->user->email = $data->email;
        $this->user->password = $data->password;
        $this->user->role = $data->role;

        if ($this->user->emailExists()) {
            Response::error("User already exists");
        }

        $this->db->beginTransaction();

        try {
            if ($this->user->create()) {
                $user_id = $this->user->id;
                
                if ($data->role === 'patient') {
                    $query = "INSERT INTO patients (user_id, full_name) VALUES (:user_id, :full_name)";
                    $stmt = $this->db->prepare($query);
                    $stmt->bindParam(":user_id", $user_id);
                    $stmt->bindParam(":full_name", $data->full_name);
                    $stmt->execute();
                } else if ($data->role === 'doctor') {
                    if (!isset($data->specialization)) throw new Exception("Specialization required for doctors");
                    $query = "INSERT INTO doctors (user_id, full_name, specialization) VALUES (:user_id, :full_name, :specialization)";
                    $stmt = $this->db->prepare($query);
                    $stmt->bindParam(":user_id", $user_id);
                    $stmt->bindParam(":full_name", $data->full_name);
                    $stmt->bindParam(":specialization", $data->specialization);
                    $stmt->execute();
                }

                $this->db->commit();
                Response::success("User registered successfully", ["id" => $user_id], 201);
            } else {
                throw new Exception("Unable to create user");
            }
        } catch (Exception $e) {
            $this->db->rollBack();
            Response::error($e->getMessage());
        }
    }

    public function login() {
        $data = json_decode(file_get_contents("php://input"));

        if (!isset($data->email) || !isset($data->password)) {
            Response::error("Missing login data");
        }

        $this->user->email = $data->email;
        $email_exists = $this->user->emailExists();

        if ($email_exists && password_verify($data->password, $this->user->password)) {
            $payload = [
                "id" => $this->user->id,
                "role" => $this->user->role,
                "email" => $this->user->email,
                "exp" => time() + (3600 * 24) // 24 hours
            ];
            
            $token = JWT::encode($payload);
            
            Response::success("Login successful", [
                "token" => $token,
                "user" => [
                    "id" => $this->user->id,
                    "email" => $this->user->email,
                    "role" => $this->user->role
                ]
            ]);
        } else {
            Response::error("Invalid email or password", 401);
        }
    }
}
?>
