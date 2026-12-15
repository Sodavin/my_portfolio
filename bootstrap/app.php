<?php

use App\Http\Middleware\HandleAppearance;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

$app = Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');

        $middleware->encryptCookies(except: ['appearance', 'sidebar_state']);

        $middleware->web(append: [
            HandleAppearance::class,
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->report(function (Throwable $e): bool {
            if (($_SERVER['VERCEL'] ?? $_ENV['VERCEL'] ?? null) !== null) {
                $trace = collect($e->getTrace())
                    ->take(5)
                    ->map(fn (array $f): string => ($f['file'] ?? '?').':'.($f['line'] ?? '?').' '.$f['function'])
                    ->implode(' | ');
                error_log('VERCEL_EXC: '.$e::class.' - '.$e->getMessage().' @ '.$e->getFile().':'.$e->getLine().' TRACE: '.$trace);

                return false;
            }

            return true;
        });

        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();

if (($_SERVER['VERCEL'] ?? $_ENV['VERCEL'] ?? null) !== null) {
    $app->useStoragePath('/tmp/storage');
}

return $app;
