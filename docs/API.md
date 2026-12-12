# PCMS REST API

All endpoints are under `/api`. First-party browser endpoints use Laravel authentication and authorization middleware; the external campaign handover endpoints use the dedicated integration bearer token documented below. The first-party frontend authenticates through Laravel/Sanctum sessions; Supabase PostgreSQL is only the database host and Supabase Auth is not required.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/dashboard` | Dashboard metrics, activities, analytics |
| GET/POST | `/assets` | Asset registry list and creation |
| GET/PATCH/DELETE | `/assets/{asset}` | Asset details, update, archive |
| POST | `/ocr/scan` | Send an asset label image to OCR |
| GET/POST | `/transfers` | Asset transfer workflow |
| GET/POST | `/maintenance` | Maintenance schedules and history |
| GET/POST | `/supplies` | Supplies inventory and stock control |
| GET/POST | `/purchase-requests` | PR approval workflow |
| GET/POST | `/gate-passes` | Digital gate pass and QR workflow |
| GET/POST | `/audits` | Physical audit schedules/results; GET supports `department_id`, `status`, `date_from`, `date_to`, `page`, and `per_page` filters |
| GET | `/inventory-monitoring/anomalies` | Existing anomaly alerts |
| POST | `/inventory-monitoring/analyze` | Run anomaly detection |
| GET | `/reports/{type}` | Export report metadata/download |
| GET/POST | `/users` | RBAC user management |

## Campaign and item-donation handover

BCP AMS can send an individual item donation as soon as it is submitted, or
send one consolidated report after an item-enabled campaign ends. PCMS stores
each submission in the relevant Asset or Supplies review queue; it does not
create inventory until an authorized custodian approves each item.

The sender must use HTTPS and a server-side bearer token configured as
`DONATION_INTEGRATION_TOKEN` in the PCMS backend environment. Do not send a
Supabase key. Requests are rate limited.

### Receive a report

`POST /api/integrations/campaign-handover`

For an individual item donation, send one item, use the donation reference for
both `report_reference` and `source_item_reference`, set
`submission_type` to `item_donation`, and omit `campaign_ended_at`:

```json
{
  "submission_type": "item_donation",
  "report_reference": "DON-1001",
  "campaign_id": "42",
  "campaign_name": "Community Equipment Drive",
  "items": [
    {
      "source_item_reference": "DON-1001",
      "donation_type": "asset",
      "name": "Laptop",
      "quantity": 1,
      "condition": "under_inspection",
      "donor_name": "Alumni Donor"
    }
  ]
}
```

Different item donations from the same campaign use separate report
references and are each independently reviewable. An individual submission
must contain exactly one item. Campaign reports may continue using the
consolidated format below; they require `campaign_ended_at` and remain limited
to one final report per campaign.

```json
{
  "submission_type": "campaign_report",
  "report_reference": "BCP-CAMPAIGN-2026-001",
  "campaign_id": "42",
  "campaign_name": "Community Equipment Drive",
  "campaign_ended_at": "2026-12-01",
  "items": [
    {
      "source_item_reference": "donation-line-1001",
      "donation_type": "asset",
      "name": "Laptop",
      "quantity": 3,
      "brand": "Example",
      "model": "Model A",
      "serial_number": "SERIAL-001",
      "description": "Portable computer",
      "condition": "good",
      "estimated_value": 25000
    },
    {
      "source_item_reference": "donation-line-1002",
      "donation_type": "supply",
      "name": "Printer paper",
      "quantity": 20,
      "unit": "ream",
      "category": "Office supplies",
      "unit_price": 0
    }
  ]
}
```

Each item requires a unique source reference, type (`asset` or `supply`), name,
and positive quantity. Supply items also require a unit. `donor_name` may be
included for inventory provenance; do not send alumni identifiers, contact
details, receipts, or other sensitive donor data. A successful first receipt returns `202`
with the report reference and `pending_review` status. Repeating an identical
report is safe; reusing a report reference with different content returns
`409`.

### Review in PCMS

`GET /api/donation-handover-items?type=asset|supply` lists pending items for
authorized inventory roles. The notifications link to Asset Registry for asset
donations and Supplies Inventory for supply donations. The reviewer maps the
item to a PCMS department (and, for assets, a PCMS asset category and verified
condition) before accepting it.

- `PATCH /api/donation-handover-items/{id}/approve` creates the corresponding
  inventory record and records the reviewer.
- `PATCH /api/donation-handover-items/{id}/reject` requires a review reason.
- `GET /api/integrations/campaign-handover/{report_reference}` lets the sending
  system poll the report and per-item outcomes using the same bearer token.

The sender can mark its outbox report as received after the `202` response, then
poll PCMS for the final per-item review results. PCMS can also update the
Alumni tracking table after review, as described below.

### Notify Alumni after review

When every item in a report has been approved or rejected, PCMS upserts one
row into the Alumni project's `pcms_handover_tracking` table using
`report_reference` as the conflict key. A fully accepted report is sent as
`received`; a completed report with any rejected item is sent as `failed`.
Partially reviewed reports remain pending. The `pcms_message` includes the
item outcomes, inventory references, and any rejection reasons.

Configure `ALUMNI_TRACKING_SUPABASE_URL` as the Alumni Supabase project base
URL and `ALUMNI_TRACKING_SUPABASE_SERVICE_ROLE_KEY` as a server-only secret in
the PCMS backend environment. Run `sql-for-tracking.sql` against the Alumni
Supabase project first. Do not put the service-role key in the frontend or
source control. Failed status updates are retried by
`donations:sync-handover-tracking`; enable Laravel's scheduler to run it every
five minutes.

If PCMS records HTTP `403` with Postgres code `42501`, the Alumni database role
does not have the privileges needed for the upsert. In the Alumni Supabase SQL
Editor, grant the server-only `service_role` access to this table:

```sql
GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.pcms_handover_tracking TO service_role;
```

Keep row-level security enabled; do not grant these privileges to `anon` or
`authenticated`. After fixing the grant or replacing an incorrect key, retry
failed reports from the PCMS backend with
`php artisan donations:sync-handover-tracking`.

## OSAS first-aid supply incidents

This integration is separate from the asset damage-report endpoint. OSAS sends
lost, damaged, or unserviceable first-aid supply reports to PCMS; receipt only
creates a review item and a PCMS notification. PCMS stock is changed only when
an authorized reviewer approves an item.

### OSAS to PCMS intake

`POST /api/integrations/osas/supply-incidents`

Configure `OSAS_TO_PCMS_TOKEN` in the PCMS backend and use the same token from
the OSAS server as a bearer token. Use HTTPS and do not send a Supabase key or
personal contact details; use an OSAS reporter reference. Example:

```json
{
  "report_id": "OSAS-INC-2026-000123",
  "reported_at": "2026-12-11T10:30:00Z",
  "reported_by_reference": "OSAS-USER-42",
  "location": "First Aid Room",
  "items": [
    {
      "source_item_id": "OSAS-FA-210",
      "sku": "GAUZE-001",
      "item_name": "Sterile gauze",
      "quantity": 2,
      "unit": "packs",
      "incident_type": "damaged",
      "incident_date": "2026-12-11",
      "description": "Packaging damaged"
    }
  ]
}
```

`incident_type` must be `lost`, `damaged`, or `unserviceable`. A successful
first submission returns `202` with `pending_review`. Replaying an identical
`report_id` is safe; reusing it with different content returns `409`.

### PCMS review and stock adjustment

- `GET /api/osas/supply-incidents` lists received reports for authorized
  inventory reviewers.
- `GET /api/osas/supply-incidents/reference-data` lists PCMS supplies for
  matching OSAS items to PCMS stock records.
- `PATCH /api/osas/supply-incidents/items/{id}/approve` requires a PCMS
  `supply_id` and `approved_quantity`. PCMS checks available stock and records
  a `write_off` stock movement. Unserviceable maps to the existing `unusable`
  write-off category; the OSAS incident itself retains `unserviceable`.
- `PATCH /api/osas/supply-incidents/items/{id}/reject` requires a reason and
  makes no stock change.

Reports are complete once all items are approved or rejected. Partial approvals
only write off the approved quantity. Duplicate decisions are rejected, and
stock movements are created inside the same database transaction as the item
decision.

### PCMS result callback to OSAS

Configure `OSAS_CALLBACK_URL` and `OSAS_CALLBACK_TOKEN` in the PCMS backend.
When all report items are decided, PCMS posts the decisions with a stable
`event_id` and `Idempotency-Key`. OSAS must apply each approved item exactly
once and acknowledge only after applying the stock change, with JSON such as:

```json
{
  "event_id": "the-event-id-from-the-request",
  "status": "applied"
}
```

Rejected items have `approved_quantity: 0`; OSAS must leave their stock
unchanged. If the callback is missing or fails, PCMS shows the sync state and
retries completed reports with `osas:sync-supply-incidents`. Enable Laravel's
scheduler to run every five minutes. Until OSAS provides and implements this
callback endpoint, PCMS can receive and review reports but cannot update OSAS
stock.

## Forwarded clinic requests

Configure `OSAS_SUPABASE_URL` and `OSAS_SUPABASE_SERVICE_ROLE_KEY` in the
server-side backend `.env`. Do not add either value to frontend environment
files or source code.

`GET /api/osas/clinic-forwards` pulls OSAS PostgREST rows, upserts PCMS feed
snapshots by `clinic_request_code`, and applies search, campus, status,
`limit`, and `offset` filters locally. `clinic_request_code` remains unique.

`PATCH /api/osas/clinic-forwards/{clinicRequestCode}/provide` persists
`Provided`, staff name, and action time locally. The unable-to-provide endpoint
requires and persists remarks. The OSAS feed is read-only in this integration.
