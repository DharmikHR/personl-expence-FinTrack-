<?php
// backend/api/delete_transaction.php
require_once '../api_header.php';
require_once '../config/db.php';

// Get data from the request (sent via DELETE method)
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->id) && !empty($data->user_id)) {
    try {
        // Prepare query to delete only if the transaction belongs to the user
        $query = "DELETE FROM transactions WHERE id = :id AND user_id = :user_id";
        $stmt = $pdo->prepare($query);

        $stmt->bindParam(':id', $data->id);
        $stmt->bindParam(':user_id', $data->user_id);

        if ($stmt->execute()) {
            if ($stmt->rowCount() > 0) {
                echo json_encode(["status" => "success", "message" => "Transaction deleted."]);
            } else {
                http_response_code(404);
                echo json_encode(["status" => "error", "message" => "Transaction not found or unauthorized."]);
            }
        } else {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Execution failed."]);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Incomplete data."]);
}
?>