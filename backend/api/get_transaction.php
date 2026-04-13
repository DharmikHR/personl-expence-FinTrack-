<?php
// backend/api/get_transaction.php
require_once '../api_header.php';
require_once '../config/db.php';

$user_id = isset($_GET['user_id']) ? $_GET['user_id'] : null;

if ($user_id) {
    try {
        $query = "SELECT * FROM transactions WHERE user_id = :user_id ORDER BY transaction_date DESC";
        $stmt = $pdo->prepare($query);
        $stmt->bindParam(':user_id', $user_id);
        $stmt->execute();
        $transactions = $stmt->fetchAll();

        echo json_encode(["status" => "success", "data" => $transactions]);
    } catch (PDOException $e) {
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "User ID required"]);
}
?>