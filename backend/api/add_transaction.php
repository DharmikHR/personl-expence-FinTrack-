<?php
// backend/api/add_transaction.php
require_once '../api_header.php';
require_once '../config/db.php';

// 1. Get the JSON data sent from the React frontend
$data = json_decode(file_get_contents("php://input"));

// 2. Validate that required fields are present
if (
    !empty($data->user_id) &&
    !empty($data->type) &&
    !empty($data->title) &&
    !empty($data->amount) &&
    !empty($data->category) &&
    !empty($data->date)
) {
    try {
        // 3. Prepare the SQL statement with placeholders to prevent SQL Injection
        $query = "INSERT INTO transactions 
                  (user_id, type, title, description, amount, category, transaction_date) 
                  VALUES (:user_id, :type, :title, :description, :amount, :category, :date)";
        
        $stmt = $pdo->prepare($query);

        // 4. Bind the parameters
        $stmt->bindParam(':user_id', $data->user_id);
        $stmt->bindParam(':type', $data->type);
        $stmt->bindParam(':title', $data->title);
        $stmt->bindParam(':description', $data->description);
        $stmt->bindParam(':amount', $data->amount);
        $stmt->bindParam(':category', $data->category);
        $stmt->bindParam(':date', $data->date);

        // 5. Execute the query
        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode([
                "status" => "success", 
                "message" => "Transaction added successfully!"
            ]);
        } else {
            http_response_code(500);
            echo json_encode([
                "status" => "error", 
                "message" => "Unable to save transaction."
            ]);
        }

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode([
            "status" => "error", 
            "message" => "Database error: " . $e->getMessage()
        ]);
    }
} else {
    // 6. Handle missing data
    http_response_code(400);
    echo json_encode([
        "status" => "error", 
        "message" => "Incomplete data. Please fill all required fields."
    ]);
}
?>