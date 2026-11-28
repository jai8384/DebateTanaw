<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM rounds ORDER BY id DESC");
        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();
        $round_number = (int)($data['round_number'] ?? 0);

        if ($round_number <= 0) {
            json_out(['error' => 'Valid round_number is required'], 422);
        }

        $stmt = db()->prepare("INSERT INTO rounds (round_number) VALUES (?)");
        $stmt->execute([$round_number]);

        json_out([
            'message' => 'Round created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}