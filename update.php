<?php
include 'db.php';
$data = json_decode(file_get_contents("php://input"), true);

$sql = "UPDATE trips 
        SET start_station=:start, end_station=:end, rider_type=:type
        WHERE ride_id=:id";

$stmt = $conn->prepare($sql);

$stmt->execute([
  ':start'=>$data['start_station'],
  ':end'=>$data['end_station'],
  ':type'=>$data['rider_type'],
  ':id'=>$data['ride_id']
]);

echo "Trip updated successfully!";
?>