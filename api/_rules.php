<?php
require_once __DIR__ . '/db.php';

// Check if teams already faced each other
function have_played(PDO $pdo, int $team1, int $team2): bool {
    $stmt = $pdo->prepare("
        SELECT COUNT(*) FROM matches
        WHERE (team_a_id = ? AND team_b_id = ?)
           OR (team_a_id = ? AND team_b_id = ?)
    ");
    $stmt->execute([$team1, $team2, $team2, $team1]);

    return (int)$stmt->fetchColumn() > 0;
}

// Find teams with the same number of wins
function same_wins(PDO $pdo, int $team1, int $team2): bool {
    $stmt = $pdo->prepare("
        SELECT total_wins FROM teams WHERE id = ?
    ");
    $stmt->execute([$team1]);
    $wins1 = $stmt->fetchColumn();

    $stmt->execute([$team2]);
    $wins2 = $stmt->fetchColumn();

    return $wins1 !== false && $wins2 !== false && (int)$wins1 === (int)$wins2;
}

// Check if adjudicator is assigned to a match
function is_assigned(PDO $pdo, int $match_id, int $adjudicator_id): bool {
    $stmt = $pdo->prepare("
        SELECT COUNT(*) FROM matches
        WHERE id = ? AND adjudicator_id = ?
    ");
    $stmt->execute([$match_id, $adjudicator_id]);

    return (int)$stmt->fetchColumn() > 0;
}

// Check if a match already has a ballot
function ballot_exists(PDO $pdo, int $match_id): bool {
    $stmt = $pdo->prepare("
        SELECT COUNT(*) FROM ballots WHERE match_id = ?
    ");
    $stmt->execute([$match_id]);

    return (int)$stmt->fetchColumn() > 0;
}