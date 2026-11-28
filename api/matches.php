<?php
require_once __DIR__ . '/_auth.php';
require_once __DIR__ . '/_rules.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM ballots ORDER BY id ASC");
        json_out($stmt->fetchAll());

    case 'POST':
        $user = require_role(['adjudicator']);

        $data = json_in();

        $match_id = (int)($data['match_id'] ?? 0);
        $winner_id = (int)($data['winner_team_id'] ?? 0);
        $reason = trim($data['reason'] ?? '');

        if (!$match_id || !$winner_id || $reason === '') {
            json_out(['error' => 'match_id, winner_team_id, and reason are required'], 422);
        }

        if (!is_assigned(db(), $match_id, $user['id'])) {
            json_out(['error' => 'You are not assigned to this match'], 403);
        }

        if (ballot_exists(db(), $match_id)) {
            json_out(['error' => 'This match already has a ballot'], 409);
        }

        $stmt = db()->prepare("INSERT INTO ballots (match_id, adjudicator_id, winner_team_id, reason) VALUES (?, ?, ?, ?)");
        $stmt->execute([$match_id, $user['id'], $winner_id, $reason]);

        json_out([
            'message' => 'Ballot submitted',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}