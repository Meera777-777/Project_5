<?php
include 'db.php';
$data = json_decode(file_get_contents("php://input"), true);

$sql = "DELETE FROM trips WHERE ride_id = :id";
$stmt = $conn->prepare($sql);

$stmt->execute([':id' => $data['ride_id']]);

echo "Trip deleted successfully!";
?>