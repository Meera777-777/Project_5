<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"), true);

try {
    $sql = "INSERT INTO trips (ride_id, start_station, end_station, rider_type)
            VALUES (:ride_id, :start_station, :end_station, :rider_type)";

    $stmt = $conn->prepare($sql);

    $stmt->execute([
        ':ride_id' => $data['ride_id'],
        ':start_station' => $data['start_station'],
        ':end_station' => $data['end_station'],
        ':rider_type' => $data['rider_type']
    ]);

    echo "Trip added successfully!";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>