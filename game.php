<?php
// Database credentials
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "car_game";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get score from POST request, and sanitize it
$score = isset($_POST['score']) ? (int)$_POST['score'] : 0;

// Prepare the SQL query to prevent SQL injection
$stmt = $conn->prepare("INSERT INTO scores (player_name, score) VALUES (?, ?)");
$stmt->bind_param("si", $player_name, $score);

// Set player name (can be dynamic if needed)
$player_name = 'Player1';

// Execute the query
if ($stmt->execute()) {
    echo "Score saved successfully!";
} else {
    echo "Error: " . $stmt->error;
}

// Close the connection
$stmt->close();
$conn->close();
?>
