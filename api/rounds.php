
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

        $stmt = db()->prepare(
            "INSERT INTO rounds (round_number) VALUES (?)"
        );

        $stmt->execute([$round_number]);

        json_out([
            'message' => 'Round created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    case 'PUT':
        require_role(['tab_director']);

        $id = (int)($_GET['id'] ?? 0);
        $data = json_in();
        $round_number = (int)($data['round_number'] ?? 0);

        if ($id <= 0 || $round_number <= 0) {
            json_out(['error' => 'Valid round ID and round_number are required'], 422);
        }

        $check = db()->prepare("SELECT id FROM rounds WHERE id = ?");
        $check->execute([$id]);

        if (!$check->fetch()) {
            json_out(['error' => 'Round not found'], 404);
        }

        $stmt = db()->prepare(
            "UPDATE rounds SET round_number = ? WHERE id = ?"
        );

        $stmt->execute([$round_number, $id]);

        json_out(['message' => 'Round updated successfully']);

    case 'DELETE':
        require_role(['tab_director']);

        $id = (int)($_GET['id'] ?? 0);

        if ($id <= 0) {
            json_out(['error' => 'Valid round ID is required'], 422);
        }

        $check = db()->prepare("SELECT id FROM rounds WHERE id = ?");
        $check->execute([$id]);

        if (!$check->fetch()) {
            json_out(['error' => 'Round not found'], 404);
        }

        $stmt = db()->prepare("DELETE FROM rounds WHERE id = ?");
        $stmt->execute([$id]);

        json_out(['message' => 'Round deleted successfully']);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}
