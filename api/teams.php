<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM teams ORDER BY id ASC");
        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();
        $name = trim($data['name'] ?? '');

        if ($name === '') {
            json_out(['error' => 'Team name is required'], 422);
        }

        $stmt = db()->prepare("INSERT INTO teams (name) VALUES (?)");
        $stmt->execute([$name]);

        json_out([
            'message' => 'Team created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}