<?php
require_once 'api_header.php';
require_once 'config/db.php';

if ($pdo) {
    echo json_encode(["status" => "success", "message" => "Connected to MySQL successfully!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Connection failed."]);
}
?>