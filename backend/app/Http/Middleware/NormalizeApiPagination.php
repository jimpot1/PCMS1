<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class NormalizeApiPagination
{
    public function handle(Request $request, Closure $next): Response
    {
        $limitKeys = ['per_page', 'limit'];
        foreach ($limitKeys as $key) {
            if ($request->query->has($key)) {
                $value = (int) $request->query->get($key);
                $maximum = $key === 'per_page' ? 100 : 200;
                $request->query->set($key, (string) max(1, min($maximum, $value)));
            }
        }

        if ($request->query->has('page')) {
            $request->query->set('page', (string) max(1, (int) $request->query->get('page')));
        }

        return $next($request);
    }
}
