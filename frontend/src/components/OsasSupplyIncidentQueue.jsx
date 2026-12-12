import React, { useCallback, useEffect, useState } from "react";
import { AlertTriangle, Check, RefreshCw, X } from "lucide-react";
import useLiveSync from "../hooks/useLiveSync.js";
import { pcmsApi } from "../services/api.js";

const incidentLabels = {
  lost: "Lost",
  damaged: "Damaged",
  unserviceable: "Unserviceable",
};

function initialItemForm(item) {
  return {
    supply_id: item.supply_id ? String(item.supply_id) : "",
    approved_quantity: String(item.quantity),
    review_notes: "",
  };
}

export default function OsasSupplyIncidentQueue() {
  const [reports, setReports] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [forms, setForms] = useState({});
  const [loading, setLoading] = useState(true);
  const [busyItemId, setBusyItemId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const [reportRows, referenceData] = await Promise.all([
        pcmsApi.osasSupplyIncidents({ limit: 100 }),
        pcmsApi.osasSupplyIncidentReferenceData(),
      ]);
      setReports(reportRows || []);
      setSupplies(referenceData?.supplies || []);
      setForms((current) => {
        const next = { ...current };
        for (const report of reportRows || []) {
          for (const item of report.items || []) {
            if (!next[item.id]) next[item.id] = initialItemForm(item);
          }
        }
        return next;
      });
      setError("");
    } catch (loadError) {
      setError(loadError.message || "Could not load OSAS supply incident reports.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useLiveSync(() => load(), { intervalMs: 60000 });

  const updateForm = (itemId, field, value) => {
    setForms((current) => ({
      ...current,
      [itemId]: { ...current[itemId], [field]: value },
    }));
  };

  const processItem = async (item, decision) => {
    const form = forms[item.id] || initialItemForm(item);
    setBusyItemId(item.id);
    setError("");
    setMessage("");
    try {
      if (decision === "approve") {
        if (!form.supply_id) {
          throw new Error("Select the matching PCMS supply before approving.");
        }
        await pcmsApi.approveOsasSupplyIncidentItem(item.id, {
          supply_id: Number(form.supply_id),
          approved_quantity: Number(form.approved_quantity),
          review_notes: form.review_notes || null,
        });
        setMessage("Incident approved. PCMS stock was written off; OSAS delivery status is shown on the report.");
      } else {
        if (!form.review_notes.trim()) {
          throw new Error("Enter a reason before rejecting this incident.");
        }
        await pcmsApi.rejectOsasSupplyIncidentItem(item.id, {
          review_notes: form.review_notes.trim(),
        });
        setMessage("Incident rejected. No stock was changed.");
      }
      await load();
      window.dispatchEvent(new Event("pcms:dataChanged"));
    } catch (actionError) {
      setError(actionError.message || "Could not process the OSAS supply incident.");
    } finally {
      setBusyItemId(null);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: 1400, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>OSAS First Aid Supply Incidents</h1>
          <p style={{ margin: "6px 0 0", color: "var(--text-muted, #64748b)" }}>
            Review OSAS lost, damaged, and unserviceable first-aid stock reports. PCMS verifies and approves or rejects the affected item, records the stock write-off or rejection, and reports the decision back to OSAS.
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={load} disabled={loading}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      {error && <div className="form-message error" role="alert">{error}</div>}
      {message && <div className="form-message success" role="status">{message}</div>}

      {loading ? (
        <div className="loading-card">Loading OSAS supply incidents...</div>
      ) : reports.length === 0 ? (
        <div className="table-card" style={{ padding: 24 }}>No OSAS incident reports received.</div>
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {reports.map((report) => (
            <section className="table-card" key={report.id} style={{ padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 18 }}>OSAS report {report.external_report_id}</h2>
                  <div style={{ color: "var(--text-muted, #64748b)", marginTop: 4 }}>
                    {report.location || "Location not provided"}
                    {report.reported_by_reference ? ` · Reporter ${report.reported_by_reference}` : ""}
                    {report.reported_at ? ` · ${new Date(report.reported_at).toLocaleString()}` : ""}
                  </div>
                </div>
                <div>
                  <strong>{report.status === "completed" ? "Processed" : "Awaiting review"}</strong>
                  {report.status === "completed" && (
                    <div style={{ color: report.callback_sync_status === "sent" ? "#15803d" : "#b45309", marginTop: 4 }}>
                      OSAS result sync: {String(report.callback_sync_status || "unknown").replaceAll("_", " ")}
                    </div>
                  )}
                  {report.callback_sync_error && (
                    <div role="status" style={{ color: "#b91c1c", maxWidth: 440, marginTop: 4 }}>
                      {report.callback_sync_error}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {(report.items || []).map((item) => {
                  const form = forms[item.id] || initialItemForm(item);
                  const pending = item.status === "pending_review";
                  return (
                    <article key={item.id} style={{ border: "1px solid var(--border, #e2e8f0)", borderRadius: 10, padding: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                        <div>
                          <strong>{item.item_name}</strong>
                          <div style={{ color: "var(--text-muted, #64748b)", marginTop: 4 }}>
                            OSAS item {item.source_item_id}{item.source_sku ? ` · SKU ${item.source_sku}` : ""}
                          </div>
                          <div style={{ marginTop: 4 }}>
                            {incidentLabels[item.incident_type] || item.incident_type}: {item.quantity} {item.unit}
                            {item.incident_date ? ` · Reported ${item.incident_date}` : ""}
                          </div>
                          {item.description && <p style={{ margin: "6px 0 0" }}>{item.description}</p>}
                        </div>
                        <strong>{pending ? "Pending review" : item.status === "accepted" ? "Approved" : "Rejected"}</strong>
                      </div>

                      {pending ? (
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(220px, 2fr) minmax(110px, 1fr) minmax(220px, 2fr) auto auto", gap: 10, alignItems: "end", marginTop: 14 }}>
                          <label>
                            Match PCMS supply
                            <select
                              className="form-input"
                              value={form.supply_id}
                              onChange={(event) => updateForm(item.id, "supply_id", event.target.value)}
                            >
                              <option value="">Select a PCMS supply</option>
                              {supplies.map((supply) => (
                                <option key={supply.id} value={supply.id}>
                                  {supply.sku || `#${supply.id}`} · {supply.name} (stock: {supply.stock} {supply.unit})
                                </option>
                              ))}
                            </select>
                          </label>
                          <label>
                            Approve quantity
                            <input
                              className="form-input"
                              type="number"
                              min="1"
                              max={item.quantity}
                              value={form.approved_quantity}
                              onChange={(event) => updateForm(item.id, "approved_quantity", event.target.value)}
                            />
                          </label>
                          <label>
                            Review note / rejection reason
                            <input
                              className="form-input"
                              value={form.review_notes}
                              onChange={(event) => updateForm(item.id, "review_notes", event.target.value)}
                              placeholder="Required when rejecting"
                            />
                          </label>
                          <button
                            className="primary-button"
                            type="button"
                            disabled={busyItemId === item.id}
                            onClick={() => processItem(item, "approve")}
                          >
                            <Check size={16} /> Approve
                          </button>
                          <button
                            className="secondary-button"
                            type="button"
                            disabled={busyItemId === item.id}
                            onClick={() => processItem(item, "reject")}
                          >
                            <X size={16} /> Reject
                          </button>
                        </div>
                      ) : (
                        <div style={{ marginTop: 10, color: "var(--text-muted, #64748b)" }}>
                          {item.status === "accepted"
                            ? `${item.approved_quantity} ${item.unit} written off from PCMS stock.`
                            : "No stock was changed."}
                          {item.review_notes ? ` Reviewer note: ${item.review_notes}` : ""}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              {report.status === "completed" && report.callback_sync_status !== "sent" && (
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12, color: "#92400e" }}>
                  <AlertTriangle size={16} />
                  <span>PCMS has processed this report, but OSAS has not yet acknowledged the result.</span>
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
