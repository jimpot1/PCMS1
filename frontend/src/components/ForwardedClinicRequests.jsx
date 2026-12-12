import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, Check, ChevronLeft, ChevronRight, Eye, RefreshCw, Search, X } from "lucide-react";
import useLiveSync from "../hooks/useLiveSync.js";
import { pcmsApi } from "../services/api.js";

const PAGE_SIZE = 20;
const STATUS_OPTIONS = ["Forwarded", "Provided", "Unable to Provide", "Returned", "Checked OK", "Delivered"];

function text(value, fallback = "—") {
  if (value === null || value === undefined || value === "") return fallback;
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function dateText(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function detailsFor(row) {
  if (!row?.details_json) return null;
  if (typeof row.details_json === "object") return row.details_json;
  try {
    const parsed = JSON.parse(row.details_json);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function statusStyle(status) {
  const map = {
    Forwarded: ["#eff6ff", "#1d4ed8"],
    Provided: ["#ecfdf5", "#047857"],
    "Unable to Provide": ["#fef2f2", "#b91c1c"],
    Returned: ["#fff7ed", "#c2410c"],
    "Checked OK": ["#f0fdf4", "#15803d"],
    Delivered: ["#f5f3ff", "#6d28d9"],
  };
  const [background, color] = map[status] || ["#f1f5f9", "#475569"];
  return { display: "inline-flex", borderRadius: 999, padding: "4px 10px", background, color, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" };
}

export default function ForwardedClinicRequests() {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ total: 0, campuses: [] });
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [campusId, setCampusId] = useState("");
  const [status, setStatus] = useState("");
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [syncWarning, setSyncWarning] = useState("");
  const [callbackWarning, setCallbackWarning] = useState("");
  const [selectedCode, setSelectedCode] = useState("");
  const [remarks, setRemarks] = useState("");
  const [unableForm, setUnableForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const cacheKey = "pcms:forwarded-clinic-requests:v1";

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (cached && Array.isArray(cached.rows) && Date.now() - Number(cached.cachedAt || 0) < 10 * 60 * 1000) {
        setRows(cached.rows);
        setMeta(cached.meta || { total: cached.rows.length, campuses: [] });
        setLoading(false);
      }
    } catch {
      localStorage.removeItem(cacheKey);
    }
  }, []);

  useEffect(() => {
    if (!loading || rows.length === 0) return undefined;
    const guard = window.setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => window.clearTimeout(guard);
  }, [loading, rows.length]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const load = useCallback(async (background = false, liveSync = false) => {
    if (background) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const response = await pcmsApi.forwardedClinicRequests({
        search: debouncedSearch,
        campus_id: campusId,
        status,
        limit: PAGE_SIZE,
        offset,
        sync: liveSync,
      });
      setError("");
      setRows(Array.isArray(response?.data) ? response.data : []);
      setMeta(response?.meta || { total: 0, campuses: [] });
      try {
        localStorage.setItem(cacheKey, JSON.stringify({
          cachedAt: Date.now(),
          rows: Array.isArray(response?.data) ? response.data : [],
          meta: response?.meta || { total: 0, campuses: [] },
        }));
      } catch {
        // Cached UI data is optional; live data is still usable.
      }
      setSyncWarning(response?.meta?.sync_warning || "");
      setCallbackWarning(response?.meta?.callback_sync_warning || "");
    } catch (loadError) {
      if (background) {
        setSyncWarning(loadError.message || "OSAS live synchronization is temporarily unavailable. Showing the saved PCMS snapshot.");
      } else {
        setError(loadError.message || "Could not load forwarded clinic requests.");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [campusId, debouncedSearch, offset, status]);

  useEffect(() => { load(); }, [load]);
  useLiveSync(() => load(true, true), { intervalMs: 60000 });

  const selected = useMemo(() => rows.find((row) => row.clinic_request_code === selectedCode) || null, [rows, selectedCode]);
  const details = detailsFor(selected);
  const detailItems = Array.isArray(details?.items) ? details.items : [];
  const canProcess = selected?.status === "Forwarded" && !selected?.local_status;
  const pageCount = Math.max(1, Math.ceil((meta.total || 0) / PAGE_SIZE));
  const pageNumber = Math.floor(offset / PAGE_SIZE) + 1;
  const forwardedCount = rows.filter((row) => row.status === "Forwarded").length;
  const providedCount = rows.filter((row) => row.status === "Provided").length;
  const unableCount = rows.filter((row) => row.status === "Unable to Provide").length;
  const deliveredCount = rows.filter((row) => row.status === "Delivered").length;

  const filterChange = (setter, value) => {
    setter(value);
    setOffset(0);
  };

  const action = async (kind) => {
    if (!selected) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      let actionResponse;
      if (kind === "provide") {
        actionResponse = await pcmsApi.provideForwardedClinicRequest(selected.clinic_request_code);
      } else {
        if (!remarks.trim()) {
          setError("Enter a reason before submitting Unable to Provide.");
          setBusy(false);
          return;
        }
        actionResponse = await pcmsApi.unableToProvideForwardedClinicRequest(selected.clinic_request_code, { remarks: remarks.trim() });
        setUnableForm(false);
        setRemarks("");
      }
      await load(true);
      setCallbackWarning(actionResponse?.meta?.osas_sync_warning || "");
      setNotice(actionResponse?.meta?.osas_sync_warning
        ? "Decision saved in PCMS; OSAS confirmation is pending and will retry automatically."
        : kind === "provide"
          ? "Item marked as provided in PCMS and OSAS."
          : "Unable-to-provide decision saved in PCMS and OSAS.");
      window.dispatchEvent(new Event("pcms:dataChanged"));
    } catch (actionError) {
      setError(actionError.message || "Could not save this decision.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="clinic-page">
      <header className="clinic-page-header">
        <div>
          <p className="clinic-eyebrow">OSAS Integration</p>
          <h1 style={{ margin: 0 }}>Forwarded Clinic Requests</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-muted, #64748b)" }}>Review OSAS clinic requests and record fulfillment decisions in PCMS.</p>
        </div>
        <button className="secondary-button" type="button" onClick={() => load(false, true)} disabled={loading || refreshing}><RefreshCw size={16} /> {refreshing ? "Refreshing…" : "Refresh"}</button>
      </header>

      {error && <div className="form-message error" role="alert">{error}</div>}
      {notice && <div className="form-message success" role="status">{notice}</div>}
      {callbackWarning && (
        <div className="form-message clinic-sync-warning" role="status">
          <strong>OSAS has not confirmed the PCMS decision.</strong>
          {" "}{callbackWarning}
        </div>
      )}
      {syncWarning && (
        <div className="form-message clinic-sync-warning" role="status">
          <strong>OSAS live sync is unavailable.</strong>
          {" "}PCMS is showing saved clinic records. {syncWarning}
        </div>
      )}

      <section className="clinic-summary-grid" aria-label="Forwarded clinic request summary">
        <article><span>Forwarded</span><strong>{forwardedCount}</strong><small>Awaiting action</small></article>
        <article><span>Provided</span><strong>{providedCount}</strong><small>Handed to OSAS</small></article>
        <article><span>Unable</span><strong>{unableCount}</strong><small>Custodian declined</small></article>
        <article><span>Delivered</span><strong>{deliveredCount}</strong><small>Reached the clinic</small></article>
      </section>

      <section className="table-card clinic-filter-card">
        <div className="clinic-filter-grid">
          <label>Search code or item
            <span style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}><Search size={16} /><input className="form-input" value={search} onChange={(event) => filterChange(setSearch, event.target.value)} placeholder="Request code or item name" /></span>
          </label>
          <label>Campus
            <select className="form-input" value={campusId} onChange={(event) => filterChange(setCampusId, event.target.value)}>
              <option value="">All campuses</option>
              {(meta.campuses || []).map((campus) => <option key={campus.campus_id} value={campus.campus_id}>{campus.campus_name || campus.campus_id}</option>)}
            </select>
          </label>
          <label>Status
            <select className="form-input" value={status} onChange={(event) => filterChange(setStatus, event.target.value)}>
              <option value="">All statuses</option>
              {STATUS_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="table-card clinic-table-card">
        {loading ? (
          <div className="clinic-skeleton" role="status" aria-label="Loading forwarded clinic requests">
            {[1, 2, 3].map((item) => <div className="clinic-skeleton-row" key={item}><span /><span /><span /><span /></div>)}
          </div>
        ) : rows.length === 0 ? (
          <div className="clinic-empty-state">
            <AlertCircle size={28} />
            <strong>{error ? "Clinic requests are temporarily unavailable" : "No forwarded clinic requests"}</strong>
            <p>{error ? "The saved local data is preserved. Try refreshing when the API connection is restored." : "No requests match the selected filters."}</p>
          </div>
        ) : (
          <table className="clinic-table">
            <thead><tr>{["Request code", "Item", "Quantity", "Campus", "Urgency", "Forwarded by / at", "Status", "Details"].map((heading) => <th key={heading} style={{ textAlign: "left", padding: "12px 14px", borderBottom: "1px solid var(--border, #e2e8f0)", whiteSpace: "nowrap" }}>{heading}</th>)}</tr></thead>
            <tbody>{rows.map((row) => (
              <tr key={row.clinic_request_code}>
                <td className="clinic-code-cell">{text(row.clinic_request_code)}</td>
                <td><strong className="clinic-item-name">{text(row.item_name)}</strong>{row.request_type && <div className="clinic-item-type">{text(row.request_type)}</div>}</td>
                <td className="clinic-quantity">{text(row.quantity)} <span>{text(row.unit, "")}</span></td>
                <td><strong className="clinic-campus">{text(row.campus_name || row.campus_id)}</strong></td>
                <td><span className={`clinic-urgency clinic-urgency-${String(row.urgency || "standard").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{text(row.urgency)}</span></td>
                <td><div className="clinic-forwarded-by">{text(row.forwarded_by)}</div><div className="clinic-forwarded-at">{dateText(row.forwarded_at)}</div></td>
                <td><span style={statusStyle(row.status)}>{text(row.status, "Unknown")}</span></td>
                <td><button className="secondary-button clinic-view-button" type="button" onClick={() => { setSelectedCode(row.clinic_request_code); setUnableForm(false); }}><Eye size={15} /> View</button></td>
              </tr>
            ))}</tbody>
          </table>
        )}
        <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 16px", borderTop: "1px solid var(--border, #e2e8f0)" }}>
          <span style={{ color: "var(--text-muted, #64748b)", fontSize: 13 }}>{meta.total ? `${offset + 1}–${Math.min(offset + PAGE_SIZE, meta.total)} of ${meta.total}` : "0 requests"}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="secondary-button" type="button" onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))} disabled={offset === 0 || loading}><ChevronLeft size={16} /> Previous</button>
            <span style={{ fontSize: 13 }}>Page {pageNumber} of {pageCount}</span>
            <button className="secondary-button" type="button" onClick={() => setOffset(offset + PAGE_SIZE)} disabled={offset + PAGE_SIZE >= meta.total || loading}>Next <ChevronRight size={16} /></button>
          </div>
        </footer>
      </section>

      {selected && (
        <div className="clinic-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCode(""); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="clinic-request-title" className="clinic-detail-modal">
            <header className="clinic-detail-header">
              <div><h2 id="clinic-request-title" style={{ margin: 0 }}>{text(selected.clinic_request_code)}</h2><p style={{ margin: "5px 0 0", color: "var(--text-muted, #64748b)" }}>{text(selected.item_name)} · {text(selected.quantity)} {text(selected.unit, "")}</p></div>
              <button className="secondary-button" type="button" aria-label="Close details" onClick={() => setSelectedCode("")}><X size={18} /></button>
            </header>
            <div className="clinic-detail-meta"><span style={statusStyle(selected.status)}>{text(selected.status)}</span><span><b>Campus</b>{text(selected.campus_name || selected.campus_id)}</span><span><b>Urgency</b>{text(selected.urgency)}</span></div>
            <div className="clinic-detail-grid">
              <div><strong>Forwarded by:</strong> {text(selected.forwarded_by)}</div><div><strong>Forwarded at:</strong> {dateText(selected.forwarded_at)}</div>
              <div><strong>Emergency case:</strong> {text(selected.emergency_case_code)}</div><div><strong>Clinic request:</strong> {text(selected.clinic_request_id)}</div>
              {selected.local_status && <div><strong>OSAS sync:</strong> {text(selected.osas_sync_status, "Pending")}</div>}
            </div>
            <h3>Request details</h3>
            {detailItems.length > 0 ? <div className="clinic-items-list">{detailItems.map((item, index) => (
              <article className="clinic-item-card" key={`${text(item?.sku, "item")}-${index}`}>
                <strong>{text(item?.item_name || item?.name, "Requested item")}</strong>
                <div style={{ marginTop: 5 }}>Qty: {text(item?.quantity || item?.qty)} {text(item?.unit, "")} · SKU: {text(item?.sku)} · Batch: {text(item?.batch || item?.batch_number || item?.batch_no)} · Expiry: {text(item?.expiry || item?.expiry_date || item?.expiration_date)}</div>
              </article>
            ))}</div> : <p style={{ color: "var(--text-muted, #64748b)" }}>{selected.details_json ? "Request details are not valid JSON or contain no item list." : "No additional details were provided."}</p>}
            {(selected.clinic_notes || details?.clinic_notes) && <div style={{ marginBottom: 16 }}><strong>Clinic notes:</strong> {text(selected.clinic_notes || details?.clinic_notes)}</div>}
            {selected.clinic_status_snapshot && <div style={{ marginBottom: 16 }}><strong>Clinic status snapshot:</strong> {text(selected.clinic_status_snapshot)}</div>}
            {(selected.provided_at || selected.provided_by || selected.return_reason || selected.returned_at || selected.inspection_status || selected.delivered_to_clinic_at) && (
              <section className="clinic-lifecycle"><h3>Fulfillment lifecycle</h3><div className="clinic-detail-grid">
                <div><strong>Provided at:</strong> {dateText(selected.provided_at)}</div><div><strong>Provided by:</strong> {text(selected.provided_by)}</div>
                <div><strong>Return reason:</strong> {text(selected.return_reason)}</div><div><strong>Returned at:</strong> {dateText(selected.returned_at)}</div>
                <div><strong>Returned by:</strong> {text(selected.returned_by)}</div><div><strong>Inspection:</strong> {text(selected.inspection_status)}</div>
                <div><strong>Delivered to clinic at:</strong> {dateText(selected.delivered_to_clinic_at)}</div>
              </div></section>
            )}
            {selected.details_json && <details className="clinic-json-details"><summary>Full request snapshot</summary><pre>{details ? JSON.stringify(details, null, 2) : String(selected.details_json)}</pre></details>}
            {selected.local_action_at && <p style={{ color: "var(--text-muted, #64748b)" }}>Recorded by {text(selected.local_action_by)} at {dateText(selected.local_action_at)}{selected.local_remarks ? ` · ${selected.local_remarks}` : ""}</p>}
            {canProcess && (
              <div className="clinic-action-footer">
                {unableForm ? <div style={{ display: "grid", gap: 10 }}><label>Reason you are unable to provide this item<textarea className="form-input" rows={3} maxLength={5000} value={remarks} onChange={(event) => setRemarks(event.target.value)} /></label><div style={{ display: "flex", gap: 8 }}><button className="primary-button" type="button" onClick={() => action("unable")} disabled={busy}>{busy ? "Saving…" : "Submit reason"}</button><button className="secondary-button" type="button" onClick={() => setUnableForm(false)} disabled={busy}>Cancel</button></div></div>
                  : <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><button className="primary-button" type="button" onClick={() => action("provide")} disabled={busy}><Check size={16} /> {busy ? "Saving…" : "Approve & Provide Item"}</button><button className="secondary-button" type="button" onClick={() => setUnableForm(true)} disabled={busy}><AlertCircle size={16} /> Unable to Provide</button></div>}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
