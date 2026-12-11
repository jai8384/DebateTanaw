<?php
declare(strict_types=1);

function load_config(): array {
    $host = getenv('DB_HOST');
    $name = getenv('DB_NAME');
    $user = getenv('DB_USER');
    $pass = getenv('DB_PASS');

    if ($host && $name && $user !== false) {
        $ssl = getenv('DB_SSL');

        return [
            'db_host' => $host,
            'db_port' => getenv('DB_PORT') ?: '4000',
            'db_name' => $name,
            'db_user' => $user,
            'db_pass' => $pass ?: '',
            'db_ssl' => $ssl === false
                ? true
                : filter_var($ssl, FILTER_VALIDATE_BOOLEAN),
        ];
    }

    $local = __DIR__ . '/config.local.php';

    if (is_file($local)) {
        return require $local;
    }

    throw new RuntimeException('No database config');
}

function db(): PDO {
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $c = load_config();

    $dsn = "mysql:host={$c['db_host']};"
         . "port={$c['db_port']};"
         . "dbname={$c['db_name']};"
         . "charset=utf8mb4";

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ];

    if (!empty($c['db_ssl'])) {
        $caPath = '/etc/ssl/certs/ca-certificates.crt';

        if (!is_readable($caPath)) {
            throw new RuntimeException('SSL CA certificate not found');
        }

        $options[PDO::MYSQL_ATTR_SSL_CA] = $caPath;
        $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = true;
    }

    $pdo = new PDO(
        $dsn,
        $c['db_user'],
        $c['db_pass'],
        $options
    );

    return $pdo;
}

function json_out($data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data);
    exit;
}

function json_in(): array {
    $data = json_decode(
        file_get_contents('php://input') ?: '',
        true
    );

    return is_array($data) ? $data : [];
}

set_exception_handler(function (Throwable $e) {
    error_log(
        $e->getMessage() . ' in ' .
        $e->getFile() . ':' . $e->getLine()
    );

    json_out(['error' => 'Server error'], 500);
});
