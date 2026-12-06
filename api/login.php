
<?php
require_once __DIR__ . '/_auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_out(['error' => 'Method not allowed'], 405);
}

$data = json_in();

$username = trim($data['username'] ?? '');
$password = $data['password'] ?? '';

if ($username === '' || $password === '') {
    json_out(['error' => 'Username and password are required'], 422);
}

$stmt = db()->prepare("
    SELECT id, full_name, username, password, role, account_status
    FROM users
    WHERE username = ?
    LIMIT 1
");

$stmt->execute([$username]);
$user = $stmt->fetch();

if (
    !$user ||
    $user['account_status'] !== 'active' ||
    !password_verify($password, $user['password'])
) {
    json_out(['error' => 'Invalid username or password'], 401);
}

session_regenerate_id(true);

$_SESSION['user'] = [
    'id' => (int) $user['id'],
    'full_name' => $user['full_name'],
    'username' => $user['username'],
    'role' => $user['role']
];

json_out([
    'message' => 'Login successful',
    'user' => $_SESSION['user']
]);
