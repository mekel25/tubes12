<?php
require 'config.php';

$first = $_POST['firstName'];
$last = $_POST['lastName'];

$nim = $_POST['nim'];
$email = $_POST['email'];
$password = $_POST['password'];

$hashed = password_hash($password, PASSWORD_DEFAULT);

// Cek email
$checkEmail = mysqli_query($conn, "SELECT * FROM users WHERE email='$email'");
if (mysqli_num_rows($checkEmail) > 0) {
    echo json_encode(["status" => "email_exists"]);
    exit;
}

// Cek NIM
$checkNIM = mysqli_query($conn, "SELECT * FROM users WHERE nim='$nim'");
if (mysqli_num_rows($checkNIM) > 0) {
    echo json_encode(["status" => "nim_exists"]);
    exit;
}

// Insert data user baru
$query = "INSERT INTO users (first_name, last_name, nim, email, password, has_voted, created_at) 
          VALUES ('$first', '$last', '$nim', '$email', '$hashed', 0, NOW())";

if (mysqli_query($conn, $query)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => mysqli_error($conn)]);
}
?>
