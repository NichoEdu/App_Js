<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "portfolio_db";

$conn = new mysqli($servername, $username, $password, $dbname, 3307);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$firstname = $_POST['firstname'];
$lastname  = $_POST['lastname'];
$age       = $_POST['age'];
$gender    = $_POST['gender'];

$sql = "INSERT INTO users (firstname, lastname, age, gender)
        VALUES ('$firstname', '$lastname', '$age', '$gender')";

if ($conn->query($sql) === TRUE) {
    echo "Record saved successfully <br><a href='records.php'>View Records</a>";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
