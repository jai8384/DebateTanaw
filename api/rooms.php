<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM rooms ORDER BY id ASC");
        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();
        $room_name = trim($data['room_name'] ?? '');

        if ($room_name === '') {
            json_out(['error' => 'Room name is required'], 422);
        }

        $stmt = db()->prepare("INSERT INTO rooms (room_name) VALUES (?)");
        $stmt->execute([$room_name]);

        json_out([
            'message' => 'Room created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}