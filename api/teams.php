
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

        $team_name = trim($data['team_name'] ?? '');
        $department_name = trim($data['department_name'] ?? '');

        if ($team_name === '' || $department_name === '') {
            json_out([
                'error' => 'Team name and department are required'
            ], 422);
        }

        $stmt = db()->prepare(
            "INSERT INTO teams (team_name, department_name) VALUES (?, ?)"
        );

        $stmt->execute([$team_name, $department_name]);

        json_out([
            'message' => 'Team created successfully',
            'id' => (int) db()->lastInsertId()
        ], 201);

    case 'PUT':
        require_role(['tab_director']);

        $id = (int) ($_GET['id'] ?? 0);
        $data = json_in();

        $team_name = trim($data['team_name'] ?? '');
        $department_name = trim($data['department_name'] ?? '');

        if ($id <= 0 || $team_name === '' || $department_name === '') {
            json_out([
                'error' => 'Valid team ID, team name, and department are required'
            ], 422);
        }

        $stmt = db()->prepare(
            "UPDATE teams SET team_name = ?, department_name = ? WHERE id = ?"
        );

        $stmt->execute([$team_name, $department_name, $id]);

        if ($stmt->rowCount() === 0) {
            $check = db()->prepare("SELECT id FROM teams WHERE id = ?");
            $check->execute([$id]);

            if (!$check->fetch()) {
                json_out(['error' => 'Team not found'], 404);
            }
        }

        json_out(['message' => 'Team updated successfully']);

    case 'DELETE':
        require_role(['tab_director']);

        $id = (int) ($_GET['id'] ?? 0);

        if ($id <= 0) {
            json_out(['error' => 'Valid team ID is required'], 422);
        }

        $stmt = db()->prepare("DELETE FROM teams WHERE id = ?");
        $stmt->execute([$id]);

        if ($stmt->rowCount() === 0) {
            json_out(['error' => 'Team not found'], 404);
        }

        json_out(['message' => 'Team deleted successfully']);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}
