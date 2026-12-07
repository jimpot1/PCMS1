<?php

namespace App\Support;

use Illuminate\Support\Facades\DB;

final class DatabaseSearch
{
    public static function likeOperator(): string
    {
        return DB::connection()->getDriverName() === 'pgsql' ? 'ilike' : 'like';
    }
}
