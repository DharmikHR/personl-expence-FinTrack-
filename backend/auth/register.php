<?php
// backend/auth/register.php
require_once '../api_header.php';
require_once '../config/db.php';

// Get the posted JSON data from React
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->full_name) && !empty($data->email) && !empty($data->password)) {
    
    $full_name = $data->full_name;
    $email = $data->email;
    // Hash the password securely using BCRYPT
    $password = password_hash($data->password, PASSWORD_BCRYPT);

    try {
        // 1. Check if the email already exists to avoid duplicates
        $checkEmail = "SELECT id FROM users WHERE email = :email LIMIT 1";
        $checkStmt = $pdo->prepare($checkEmail);
        $checkStmt->bindParam(':email', $email);
        $checkStmt->execute();

        if ($checkStmt->rowCount() > 0) {
            http_response_code(400);
            echo json_encode(["status" => "error", "message" => "Email is already registered."]);
            exit;
        }

        // 2. Insert the new user into the database
        $query = "INSERT INTO users (full_name, email, password) VALUES (:name, :email, :password)";
        $stmt = $pdo->prepare($query);

        $stmt->bindParam(':name', $full_name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password', $password);

        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode(["status" => "success", "message" => "Account created successfully!"]);
        } else {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Unable to create account."]);
        }

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Incomplete data. Please fill all fields."]);
}
?>