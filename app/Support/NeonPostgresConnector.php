<?php

namespace App\Support;

use Illuminate\Database\Connectors\PostgresConnector;

class NeonPostgresConnector extends PostgresConnector
{
    /**
     * Create a DSN string from a configuration, appending Neon endpoint ID when needed for libpq without SNI.
     *
     * @param  array<string, mixed>  $config
     */
    protected function getDsn(array $config): string
    {
        $dsn = parent::getDsn($config);
        $host = isset($config['host']) && is_string($config['host']) ? $config['host'] : '';

        if ($host !== '' && str_ends_with($host, '.neon.tech') && ! str_contains($dsn, 'options=')) {
            $endpoint = explode('.', $host)[0];
            $dsn .= ";options='endpoint={$endpoint}'";
        }

        return $dsn;
    }
}
