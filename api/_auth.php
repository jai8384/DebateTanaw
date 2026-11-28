<?php
require_once __DIR__ . '/db.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function current_user(): ?array {
    return $_SESSION['user'] ?? null;
}

function require_login(): array {
    $user = current_user();

    if (!$user) {
        json_out(['error' => 'Unauthorized'], 401);
    }

    return $user;
}

function require_role(array $roles): array {
    $user = require_login();

    if (!in_array($user['role'], $roles, true)) {
        json_out(['error' => 'Forbidden'], 403);
    }

    return $user;
}