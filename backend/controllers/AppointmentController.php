<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/Response.php';

class AppointmentController {
    private $db;

    public function __construct() {
        $database = new Database();
        $this->db = $database->getConnection();
    }

    public function create() {
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->doctor_id) || !isset($data->patient_id) || !isset($data->date) || !isset($data->time)) {
            Response::error("Missing appointment data");
        }

        $query = "INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, notes) 
                  VALUES (:patient_id, :doctor_id, :date, :time, :notes)";
        $stmt = $this->db->prepare($query);

        $stmt->bindParam(":patient_id", $data->patient_id);
        $stmt->bindParam(":doctor_id", $data->doctor_id);
        $stmt->bindParam(":date", $data->date);
        $stmt->bindParam(":time", $data->time);
        $stmt->bindParam(":notes", $data->notes);

        if ($stmt->execute()) {
            Response::success("Appointment booked successfully", ["id" => $this->db->lastInsertId()], 201);
        } else {
            Response::error("Unable to book appointment");
        }
    }

    public function getByPatient($patient_id) {
        $query = "SELECT a.*, d.full_name as doctor_name, d.specialization 
                  FROM appointments a 
                  JOIN doctors d ON a.doctor_id = d.id 
                  WHERE a.patient_id = ? 
                  ORDER BY a.appointment_date DESC";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(1, $patient_id);
        $stmt->execute();
        $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);
        Response::send($appointments);
    }

    public function getByDoctor($doctor_id) {
        $query = "SELECT a.*, p.full_name as patient_name 
                  FROM appointments a 
                  JOIN patients p ON a.patient_id = p.id 
                  WHERE a.doctor_id = ? 
                  ORDER BY a.appointment_date DESC";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(1, $doctor_id);
        $stmt->execute();
        $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);
        Response::send($appointments);
    }

    public function updateStatus() {
        $data = json_decode(file_get_contents("php://input"));
        if (!isset($data->id) || !isset($data->status)) {
            Response::error("Missing status data");
        }

        $query = "UPDATE appointments SET status = :status WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(":status", $data->status);
        $stmt->bindParam(":id", $data->id);

        if ($stmt->execute()) {
            Response::success("Appointment status updated");
        } else {
            Response::error("Unable to update status");
        }
    }
}
?>
