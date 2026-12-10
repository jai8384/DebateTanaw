
function load_config(): array {
    $databaseUrl = getenv('DATABASE_URL');

    if ($databaseUrl) {
        $url = parse_url($databaseUrl);

        if (!$url || empty($url['host']) || empty($url['path'])) {
            throw new RuntimeException('Invalid DATABASE_URL');
        }

        return [
            'db_host' => $url['host'],
            'db_port' => $url['port'] ?? 3306,
            'db_name' => ltrim($url['path'], '/'),
            'db_user' => urldecode($url['user'] ?? ''),
            'db_pass' => urldecode($url['pass'] ?? ''),
        ];
    }

    $local = __DIR__ . '/config.local.php';

    if (is_file($local)) {
        return require $local;
    }

    throw new RuntimeException('No database configuration found.');
}

function db(): PDO {
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $c = load_config();

    $pdo = new PDO(
        "mysql:host={$c['db_host']};port={$c['db_port']};dbname={$c['db_name']};charset=utf8mb4",
        $c['db_user'],
        $c['db_pass'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

    return $pdo;
}
