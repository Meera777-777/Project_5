<?php
$host = "localhost";
$port = "5432";
$dbname = "trips_db";
$user = "postgres";
$password = "yourpassword"; // i put in my password for screenshots

try {
    $conn = new PDO("pgsql:host=$host;port=$port;dbname=$dbname", $user, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>