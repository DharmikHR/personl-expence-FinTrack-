<?php
// backend/api_header.php

// Allow your React app's origin
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Content-Type: application/json; charset=UTF-8");

// --- UPDATED LINE: Added DELETE and PUT ---
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE, PUT");

header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle the Preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    // Return a 200 OK for the browser to proceed with the real request
    http_response_code(200);
    exit;
}
?>