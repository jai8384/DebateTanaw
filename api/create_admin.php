<?php
require_once __DIR__ . '/db.php';

$hash = password_hash('admin123', PASSWORD_DEFAULT);

$stmt = db()->prepare("
    INSERT INTO users (full_name, username, password, role, account_status)
    VALUES (?, ?, ?, ?, ?)
");

$stmt->execute(['Tab Director', 'admin', $hash, 'tab_director', 'active']);

echo "Admin created successfully!";