<?php

use Illuminate\Support\Facades\Schedule;

// Sweep for quantity anomalies, repeat repairs, etc. every hour.
Schedule::command('anomalies:analyze')->hourly()->withoutOverlapping();
Schedule::command('maintenance:send-reminders')->dailyAt('08:00')->withoutOverlapping();
Schedule::command('donations:sync-handover-tracking')->everyFiveMinutes()->withoutOverlapping();
Schedule::command('osas:sync-supply-incidents')->everyFiveMinutes()->withoutOverlapping();
