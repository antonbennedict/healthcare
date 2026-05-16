<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/Response.php';

class DoctorController {
    private $db;

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    public function getAll() {
        $query = "SELECT id, full_name, specialization, bio FROM doctors";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);
        Response::send($doctors);
    }

    public function getById($id) {
        $query = "SELECT id, full_name, specialization, bio FROM doctors WHERE id = ?";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(1, $id);
        $stmt->execute();
        $doctor = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($doctor) {
            Response::send($doctor);
        } else {
            Response::error("Doctor not found", 404);
        }
    }
}
?>
