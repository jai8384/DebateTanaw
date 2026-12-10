<?php
require __DIR__ . '/db.php';

try {
    db()->query('SELECT 1');

    echo json_encode([
        'api' => 'ok',
        'db' => 'ok'
    ]);
} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        'api' => 'ok',
        'db' => 'error',
        'message' => $e->getMessage()
    ]);
}