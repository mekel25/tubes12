<?php
session_start();
require 'config.php';

// Cek apakah request method adalah POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "invalid_method"]);
    exit;
}

// Ambil input
$email = isset($_POST['email']) ? trim($_POST['email']) : null;
$password = isset($_POST['password']) ? trim($_POST['password']) : null;

// Validasi input kosong
if (!$email || !$password) {
    echo json_encode(["status" => "empty_fields"]);
    exit;
}

// Siapkan prepared statement untuk mencegah SQL Injection
$sql = "SELECT id, first_name, last_name, nim, password FROM users WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

// Cek apakah email ditemukan
if ($result->num_rows === 1) {
    $row = $result->fetch_assoc();

    // Verifikasi password
    if (password_verify($password, $row['password'])) {

        // Simpan data user ke session
        $_SESSION['user_id'] = $row['id'];
        $_SESSION['first_name'] = $row['first_name'];
        $_SESSION['last_name'] = $row['last_name'];
        $_SESSION['nim'] = $row['nim'];

        // Kirim respons sukses
        echo json_encode([
            "status" => "success",
            "user_id" => $row['id'],
            "first_name" => $row['first_name'],
            "last_name" => $row['last_name'],
            "nim" => $row['nim']
        ]);

    } else {
        echo json_encode(["status" => "wrong_password"]);
    }

} else {
    echo json_encode(["status" => "not_found"]);
}

$stmt->close();
$conn->close();
?>
