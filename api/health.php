
<?php
header('Content-Type: application/json; charset=utf-8');

http_response_code(200);

echo json_encode([
    'api' => 'ok',
    'php' => PHP_VERSION,
    'time' => date('c')
]);
