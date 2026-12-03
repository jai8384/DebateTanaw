
<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("
            SELECT speakers.*, teams.team_name
            FROM speakers
            LEFT JOIN teams ON speakers.team_id = teams.id
            ORDER BY speakers.id ASC
        ");

        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();
        $name = trim($data['name'] ?? '');
        $team_id = (int)($data['team_id'] ?? 0);

        if ($name === '' || $team_id <= 0) {
            json_out(['error' => 'Speaker name and team_id are required'], 422);
        }

        $stmt = db()->prepare(
            "INSERT INTO speakers (speaker_name, team_id) VALUES (?, ?)"
        );

        $stmt->execute([$name, $team_id]);

        json_out([
            'message' => 'Speaker created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    case 'PUT':
        require_role(['tab_director']);

        $id = (int)($_GET['id'] ?? 0);
        $data = json_in();

        $name = trim($data['name'] ?? '');
        $team_id = (int)($data['team_id'] ?? 0);

        if ($id <= 0 || $name === '' || $team_id <= 0) {
            json_out(['error' => 'Valid speaker ID, name, and team_id are required'], 422);
        }

        $check = db()->prepare("SELECT id FROM speakers WHERE id = ?");
        $check->execute([$id]);

        if (!$check->fetch()) {
            json_out(['error' => 'Speaker not found'], 404);
        }

        $stmt = db()->prepare(
            "UPDATE speakers SET speaker_name = ?, team_id = ? WHERE id = ?"
        );

        $stmt->execute([$name, $team_id, $id]);

        json_out(['message' => 'Speaker updated successfully']);

    case 'DELETE':
        require_role(['tab_director']);

        $id = (int)($_GET['id'] ?? 0);

        if ($id <= 0) {
            json_out(['error' => 'Valid speaker ID is required'], 422);
        }

        $check = db()->prepare("SELECT id FROM speakers WHERE id = ?");
        $check->execute([$id]);

        if (!$check->fetch()) {
            json_out(['error' => 'Speaker not found'], 404);
        }

        $stmt = db()->prepare("DELETE FROM speakers WHERE id = ?");
        $stmt->execute([$id]);

        json_out(['message' => 'Speaker deleted successfully']);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}
