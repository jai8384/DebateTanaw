<?php
require_once __DIR__ . '/_auth.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        require_login();

        $stmt = db()->query("SELECT * FROM speaker_scores ORDER BY id ASC");
        json_out($stmt->fetchAll());

    case 'POST':
        require_role(['tab_director']);

        $data = json_in();

        $speaker_id = (int)($data['speaker_id'] ?? 0);
        $match_id = (int)($data['match_id'] ?? 0);
        $score = (float)($data['score'] ?? 0);

        if (!$speaker_id || !$match_id || $score <= 0) {
            json_out(['error' => 'speaker_id, match_id, and valid score are required'], 422);
        }

        $stmt = db()->prepare(
            "INSERT INTO speaker_scores (speaker_id, match_id, score)
             VALUES (?, ?, ?)"
        );
        $stmt->execute([$speaker_id, $match_id, $score]);

        json_out([
            'message' => 'Speaker score created',
            'id' => (int)db()->lastInsertId()
        ], 201);

    default:
        json_out(['error' => 'Method not allowed'], 405);
}