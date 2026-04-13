<?php
// backend/api/update_transaction.php
require_once '../api_header.php';
require_once '../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (
    !empty($data->id) && 
    !empty($data->user_id) && 
    !empty($data->title) && 
    !empty($data->amount)
) {
    try {
        $query = "UPDATE transactions 
                  SET type = :type, 
                      title = :title, 
                      description = :description, 
                      amount = :amount, 
                      category = :category, 
                      transaction_date = :date 
                  WHERE id = :id AND user_id = :user_id";
        
        $stmt = $pdo->prepare($query);

        $stmt->bindParam(':id', $data->id);
        $stmt->bindParam(':user_id', $data->user_id);
        $stmt->bindParam(':type', $data->type);
        $stmt->bindParam(':title', $data->title);
        $stmt->bindParam(':description', $data->description);
        $stmt->bindParam(':amount', $data->amount);
        $stmt->bindParam(':category', $data->category);
        $stmt->bindParam(':date', $data->date);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Transaction updated successfully!"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Update failed."]);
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