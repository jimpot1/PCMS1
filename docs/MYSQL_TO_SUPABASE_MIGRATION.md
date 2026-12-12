# MySQL to Supabase PostgreSQL migration

## Status and scope

The Laravel backend is configured to default to PostgreSQL when `DB_CONNECTION`
is not set. Its PostgreSQL connection reads the standard `DB_*` variables and
requires SSL by default. Local development may continue to use MySQL by setting
`DB_CONNECTION=mysql` in the local, untracked `backend/.env`.

The 66 backend migrations were reviewed. They use Laravel schema-builder types
for auto-incrementing IDs, UUIDs, booleans, JSON, timestamps, indexes, and
foreign keys. Enum-like business values are strings with application validation;
there are no migration-defined MySQL enums, triggers, or stored procedures.
The few raw migration statements are driver-guarded for SQLite/MySQL/PostgreSQL
or use PostgreSQL syntax in PostgreSQL-specific migrations. Existing migration
history was not rewritten.

Runtime SQL compatibility findings:

- `ReportController` has a PostgreSQL `TO_CHAR` branch, SQLite `strftime`
  branch, and MySQL `DATE_FORMAT` fallback.
- Audit and purchase-request search use PostgreSQL `ILIKE` and MySQL/SQLite
  `LIKE` as appropriate.
- Other runtime SQL expressions reviewed use portable SQL or Laravel's query
  builder.
- `database/schema.sql` is an older Supabase-Auth/RLS schema and is not the
  Laravel schema. Do not execute it for this migration. Use the backend Laravel
  migrations instead.
- `db/pcms.sql` and `pcms.sql` are MySQL-format legacy dumps, not PostgreSQL
  imports.
- `app:migrate-from-supabase` is a legacy PostgreSQL-to-MySQL copy operation
  that truncates its MySQL destination. Do not use it for MySQL-to-PostgreSQL
  migration.

The React frontend sends PCMS requests to the Laravel API; database storage
types are not part of its request/response contract. Existing Laravel session,
OTP, roles, permissions, and workflow code remain unchanged.

## Migration checklist

- [x] Set PostgreSQL as the Laravel configuration fallback and map the
  PostgreSQL connection to `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`,
  and `DB_PASSWORD`.
- [x] Set PostgreSQL SSL mode to `require` by default; allow environment
  overrides for local development.
- [x] Set PostgreSQL as the example deployment connection without adding real
  credentials.
- [x] Review all backend migrations and raw runtime SQL for MySQL dependencies.
- [x] Correct architecture/API documentation to describe Laravel-managed auth.
- [x] Provision the Supabase database and run all Laravel migrations there.
- [ ] Transfer and reconcile production MySQL records.
- [ ] Run end-to-end feature tests against the populated PostgreSQL database.
- [ ] Switch production traffic and verify Hostinger connectivity, queues, and
  scheduler.

The remaining three items must be completed before declaring the application
and data migrated.

## Live verification performed

On 2026-12-07, all 66 repository migrations were run successfully in a temporary
Supabase PostgreSQL schema, followed by Laravel query-builder inserts/reads
across departments, categories, and assets with foreign keys. The temporary
schema was removed; the existing `public` schema was not changed by this test.

After backup confirmation, the 32 pending repository migrations were applied
to the existing public schema. Verification now finds all 66 repository
migrations applied, no pending repository migrations, and no unvalidated
foreign keys. Three additional historical migration records do not match files
in the current repository; they were preserved.

Read-only counts and key comparisons show that the MySQL source and PostgreSQL
target are not matching snapshots; some IDs or business keys overlap while
other tables have unrelated rows. No MySQL data was imported. A reconciliation
plan for conflicting keys and end-to-end testing against the imported dataset
are still required.

## Supabase connection setup

1. In Supabase, open **Project Settings → Database → Connection string** and
   select the connection mode appropriate for the hosting environment.
2. Set the following variables in the backend's private environment. Use the
   actual host and database username from Supabase; do not commit them.

   ```dotenv
   DB_CONNECTION=pgsql
   DB_HOST=YOUR_SUPABASE_DATABASE_HOST
   DB_PORT=5432
   DB_DATABASE=postgres
   DB_USERNAME=YOUR_SUPABASE_DATABASE_USERNAME
   DB_PASSWORD=YOUR_SUPABASE_DATABASE_PASSWORD
   DB_SSLMODE=require
   ```

3. Use Supabase's session pooler when the Hostinger network cannot reach the
   direct database endpoint (for example, IPv4-only hosting). Copy the pooler
   host, port, and username exactly from Supabase; do not assume port 5432 for
   every pooler mode.
4. Laravel continues to own authentication and authorization. Do not replace
   the `users`, OTP, session, role, or permission implementation with Supabase
   Auth. Do not apply RLS policies that expect `auth.uid()`/`auth.role()` to
   Laravel's database sessions.

For local MySQL, keep a separate local `.env` with
`DB_CONNECTION=mysql`, `DB_PORT=3306`, and the local database values. Do not
copy production credentials into a tracked file or share them with the frontend.

## Safe data transfer procedure

This repository does not contain a verified, lossless MySQL-to-PostgreSQL
import mapping for the live database. The live source and target have different
row counts and overlapping unique keys, so do not run a blind schema conversion
or import directly into the populated production target.

1. Schedule a maintenance window and pause writes to the source system. Take a
   fresh MySQL backup to an access-restricted destination, then encrypt it at
   rest according to your operations policy. For example:

   ```powershell
   mysqldump --single-transaction --routines --triggers --hex-blob `
     --user="$env:MYSQL_USER" --host="$env:MYSQL_HOST" `
     "$env:MYSQL_DATABASE" > pcms-mysql-backup.sql
   ```

   Do not put passwords in command arguments. Keep the backup private and
   verify it can be read before proceeding. This step reads, but does not alter,
   the source database.

2. Provision an isolated staging PostgreSQL database/schema. Run Laravel
   migrations against it using the same migration revision intended for
   production. Do not run `migrate:fresh` against a database containing data.
3. Use a MySQL-to-PostgreSQL data transfer tool (such as pgloader) against the
   staging database in data-only mode. Map columns explicitly where the
   deployed MySQL schema differs from Laravel migrations. Preserve IDs,
   timestamps, UUID strings, JSON payloads, and nullable values. Do not enable
   table dropping or source-side writes. Store connection details in a private
   local tool configuration, never in Git.
4. Import parent tables before dependent tables, or defer constraints only
   inside the isolated staging import transaction. Do not disable constraints
   on production to make an import pass.
5. Compare exact `COUNT(*)` values for every migrated table on source and
   target. Also compare primary-key ranges, null counts for required fields,
   foreign-key orphans, unique-key duplicates, and representative JSON/date
   values. Investigate every difference before cutover.
6. Reset PostgreSQL identity/serial sequences after explicit IDs have been
   imported. In `psql`, generate and execute a `setval` statement for every
   identity/serial column in `public`:

   ```sql
   SELECT format(
       'SELECT setval(pg_get_serial_sequence(%L, %L), COALESCE(MAX(%I), 1), COUNT(*) > 0) FROM %I.%I;',
       format('%I.%I', table_schema, table_name),
       column_name,
       column_name,
       table_schema,
       table_name
   )
   FROM information_schema.columns
   WHERE table_schema = 'public'
     AND (is_identity = 'YES' OR column_default LIKE 'nextval(%');
   \gexec
   ```

   Verify the next generated insert in staging does not collide.
7. Run the application and the tests listed below against staging, perform a
   final source/target count comparison, then take a target backup before
   cutover. Keep the original MySQL database read-only and available for
   rollback.

### Rollback

Before cutover, rollback is to discard/recreate only the isolated staging
target. After cutover, stop writes, point `DB_CONNECTION` and its `DB_*`
variables back to the untouched MySQL database, clear Laravel's cached
configuration, and restore service. Reconcile any writes accepted by PostgreSQL
after cutover before reopening the old database; otherwise those new writes
will not exist in MySQL. Never truncate or delete the original source as part
of rollback.

## Validation and release gates

Run locally before deployment:

```powershell
cd backend
php artisan test
```

For the staging PostgreSQL database, verify all migrations are applied and
exercise login/logout, OTP, session persistence, role/permission checks, asset
and supply CRUD/stock updates, issuance and approvals, requester/walk-in flows,
procurement, maintenance, audits, anomaly workflows, notifications, activity
logs, reports, and document references. Use the existing feature tests where
applicable and perform a focused authenticated smoke test for flows that need
external services or uploaded files.

Also verify that PHP has `pdo_pgsql` enabled, `php artisan migrate:status`
reports the expected migrations, and actual transactional CRUD operations
work against PostgreSQL. SQLite-backed PHPUnit success alone is not proof of
PostgreSQL compatibility.

## Hostinger deployment

1. Enable/install PHP `pdo_pgsql` (and `pgsql` if available) for the PHP version
   used by the application.
2. Add the Supabase `DB_*` values and `DB_SSLMODE=require` in Hostinger's
   private environment configuration. Never include these in Vite variables.
3. Deploy the backend revision and run, from `backend`:

   ```bash
   php artisan migrate:status
   php artisan migrate --force
   php artisan optimize:clear
   php artisan config:cache
   ```

   Run migrations only after confirming the target is the intended database
   and that a current backup exists. Do not use `migrate:fresh`.
4. Test login, OTP/session persistence, and one representative read/write
   operation. Confirm database access works from Hostinger before switching
   traffic.
5. Configure the Laravel scheduler cron and queue worker for the selected
   production drivers, then check logs and database connectivity after release.
