<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {

        // HostForge / nginx reverse proxy
        $middleware->trustProxies(at: '*');

        // Laravel Sanctum SPA authentication
        $middleware->statefulApi();

        $middleware->alias([
            'role' => \App\Http\Middleware\EnsureRole::class,
            'delete.admin' => \App\Http\Middleware\EnsureDeleteIsAdmin::class,
            'active.account' => \App\Http\Middleware\EnsureActiveAccount::class,
            'pagination.bounds' => \App\Http\Middleware\NormalizeApiPagination::class,
            'cache.invalidate' => \App\Http\Middleware\InvalidatePcmsCaches::class,
        ]);

        $middleware->redirectGuestsTo(
            function (\Illuminate\Http\Request $request) {
                if ($request->is('api/*') || $request->expectsJson()) {
                    return null;
                }

                return '/';
            }
        );
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->render(
            function (
                \Illuminate\Auth\AuthenticationException $e,
                \Illuminate\Http\Request $request
            ) {
                if ($request->is('api/*') || $request->expectsJson()) {
                    return response()->json([
                        'message' => 'Unauthenticated.',
                    ], 401);
                }

                return null;
            }
        );
    })
    ->create();