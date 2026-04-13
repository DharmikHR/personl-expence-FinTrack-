<?php
// backend/auth/login.php
require_once '../api_header.php';
require_once '../config/db.php';

// Get the posted data (React sends JSON)
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->email) && !empty($data->password)) {
    $email = $data->email;
    $password = $data->password;

    try {
        // 1. Check if the user exists
        $query = "SELECT id, full_name, password FROM users WHERE email = :email LIMIT 1";
        $stmt = $pdo->prepare($query);
        $stmt->bindParam(':email', $email);
        $stmt->execute();

        $user = $stmt->fetch();

        if ($user) {
            // 2. Verify the hashed password
            // Note: Since we don't have users yet, we will create the register API next.
            // For testing, manual password_verify requires a hashed password in DB.
            if (password_verify($password, $user['password'])) {
                echo json_encode([
                    "status" => "success",
                    "message" => "Login successful",
                    "user" => [
                        "id" => $user['id'],
                        "name" => $user['full_name'],
                        "email" => $email
                    ]
                ]);
            } else {
                http_response_code(401);
                echo json_encode(["status" => "error", "message" => "Invalid email or password."]);
            }
        } else {
            http_response_code(401);
            echo json_encode(["status" => "error", "message" => "Invalid email or password."]);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    }
} else {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Please provide both email and password."]);
}
?>