<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM speakers ORDER BY id ASC");
        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();
        $name = trim($data['name'] ?? '');
        $team_id = (int)($data['team_id'] ?? 0);

        if ($name === '' || $team_id <= 0) {
            json_out(['error' => 'Speaker name and team_id are required'], 422);
        }

        $stmt = db()->prepare("INSERT INTO speakers (name, team_id) VALUES (?, ?)");
        $stmt->execute([$name, $team_id]);

        json_out([
            'message' => 'Speaker created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}