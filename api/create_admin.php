<?php
require_once __DIR__ . '/db.php';

$accounts = [
    [
        'Tab Director',
        'admin',
        'admin123',
        'tab_director'
    ],
    [
        'Demo Adjudicator',
        'adjudicator',
        'judge123',
        'adjudicator'
    ]
];

$stmt = db()->prepare("
    INSERT INTO users
        (full_name, username, password, role, account_status)
    VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
        full_name = VALUES(full_name),
        password = VALUES(password),
        role = VALUES(role),
        account_status = VALUES(account_status)
");

foreach ($accounts as $account) {
    $hash = password_hash($account[2], PASSWORD_DEFAULT);

    $stmt->execute([
        $account[0],
        $account[1],
        $hash,
        $account[3],
        'active'
    ]);
}

echo "Demo accounts created or updated successfully!";