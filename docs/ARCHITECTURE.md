# PCMS Architecture

PCMS is designed as a subsystem inside the SMS dashboard shell.

## Layers

- React frontend: SMS-matched dashboard, RBAC views, OCR workflow, reports, charts, tables, notifications.
- Laravel 12 REST API: protected routes, validation, controllers, report export, and Laravel-managed authentication/authorization.
- Supabase PostgreSQL: normalized property, department, supply, purchase, audit, OCR, anomaly, and activity-log tables, accessed by Laravel.
- Python OCR API: Google Cloud Vision-backed asset label extraction for property number, serial number, brand, model, and description.
- Python anomaly API: inventory movement, repair, transfer, stock, and audit anomaly scoring.
- Laravel sessions and OTP: Laravel authenticates PCMS users and enforces roles/permissions. Supabase is the PostgreSQL host, not the application's authentication provider.

## Roles

System Administrator, Property Custodian, PPMO Staff, Department Head, Employee, and Auditor are enforced through protected routes and middleware.

## Local Commands

```bash
npm install --prefix frontend
npm run dev

composer install --working-dir=backend
php backend/artisan migrate --seed

uvicorn python-services.ocr.main:app --reload --port 8101
uvicorn python-services.anomaly.main:app --reload --port 8102
```
