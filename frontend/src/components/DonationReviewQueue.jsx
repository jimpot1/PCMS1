import React, { useEffect, useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';
import { pcmsApi } from '../services/api.js';
import useLiveSync from '../hooks/useLiveSync.js';

const assetConditions = ['good', 'needs_repair', 'damaged', 'under_inspection', 'unserviceable'];

const editableFields = {
  asset: [
    { key: 'brand', label: 'Brand', type: 'text' },
    { key: 'model', label: 'Model', type: 'text' },
    { key: 'serial_number', label: 'Serial number', type: 'text' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'condition', label: 'Verified condition', type: 'condition' },
    { key: 'estimated_value', label: 'Estimated value', type: 'number' },
    { key: 'donor_name', label: 'Donor/reference', type: 'text' },
  ],
  supply: [
    { key: 'category', label: 'Category', type: 'text' },
    { key: 'condition', label: 'Reported condition', type: 'text' },
    { key: 'description', label: 'Description', type: 'textarea' },
    { key: 'unit', label: 'Unit of measurement', type: 'text' },
    { key: 'unit_price', label: 'Unit price', type: 'number' },
    { key: 'minimum_stock', label: 'Minimum stock', type: 'number' },
    { key: 'expiration_date', label: 'Expiration date', type: 'date' },
    { key: 'donor_name', label: 'Donor/reference', type: 'text' },
  ],
};

const normalizeItemData = (item) => {
  const data = { ...(item.item_data || {}) };
  if (!data.unit && data.unit_of_measurement) data.unit = data.unit_of_measurement;
  delete data.unit_of_measurement;
  if (item.donation_type === 'supply' && !data.unit) data.unit = 'pieces';
  if (item.donation_type === 'asset' && !assetConditions.includes(data.condition)) data.condition = 'good';
  return data;
};

const initialChoice = (item) => ({
  department_id: '',
  category_id: '',
  condition: normalizeItemData(item).condition || 'good',
  item_name: item.item_name || '',
  quantity: String(item.quantity || 1),
  item_data: normalizeItemData(item),
  review_notes: '',
});

const editableItemData = (item, choice) => {
  const data = {};
  for (const field of editableFields[item.donation_type] || []) {
    const value = field.key === 'condition' && item.donation_type === 'asset'
      ? choice.condition
      : choice.item_data?.[field.key];
    if (value === '' || value === undefined || value === null) {
      data[field.key] = null;
    } else if (['unit_price', 'minimum_stock', 'estimated_value'].includes(field.key)) {
      data[field.key] = Number(value);
    } else {
      data[field.key] = String(value).trim();
    }
  }
  if (item.donation_type === 'supply' && !data.unit) data.unit = 'pieces';
  return data;
};

const hasUnsavedChanges = (item, choice) => {
  if (String(choice.item_name || '').trim() !== String(item.item_name || '').trim()) return true;
  if (Number(choice.quantity) !== Number(item.quantity)) return true;
  const original = editableItemData(item, initialChoice(item));
  const edited = editableItemData(item, choice);
  return Object.keys(original).some((key) => String(original[key] ?? '') !== String(edited[key] ?? ''));
};

export default function DonationReviewQueue({ type }) {
  const [items, setItems] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [categories, setCategories] = useState([]);
  const [choices, setChoices] = useState({});
  const [activeItemId, setActiveItemId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const loadQueue = async (resetItemId = null) => {
    const [queueResponse, referenceData] = await Promise.all([
      pcmsApi.donationHandoverItems(type),
      pcmsApi.donationHandoverReferenceData(),
    ]);
    const queue = queueResponse?.data || [];
    setItems(queue);
    setDepartments(referenceData?.departments || []);
    setCategories(referenceData?.asset_categories || []);
    setChoices((current) => {
      const next = { ...current };
      queue.forEach((item) => {
        const base = initialChoice(item);
        next[item.id] = resetItemId === item.id || !next[item.id]
          ? base
          : { ...base, ...next[item.id], item_data: { ...base.item_data, ...next[item.id].item_data } };
      });
      return next;
    });
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadQueue()
      .catch((loadError) => {
        if (active) setError(loadError?.message || 'Unable to load pending donations.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [type]);

  useLiveSync(async () => {
    await loadQueue();
  }, { intervalMs: 30000 });

  const updateChoice = (id, field, value) => {
    setChoices((current) => ({
      ...current,
      [id]: { ...initialChoice(items.find((item) => item.id === id)), ...current[id], [field]: value },
    }));
  };

  const updateItemData = (id, field, value) => {
    const item = items.find((entry) => entry.id === id);
    setChoices((current) => {
      const base = initialChoice(item);
      const choice = { ...base, ...current[id] };
      return {
        ...current,
        [id]: {
          ...choice,
          condition: field === 'condition' && item.donation_type === 'asset' ? value : choice.condition,
          item_data: { ...base.item_data, ...choice.item_data, [field]: value },
        },
      };
    });
  };

  const saveItemEdits = async (item) => {
    const choice = choices[item.id] || initialChoice(item);
    setSavingId(item.id);
    setError(null);
    setMessage(null);

    try {
      const response = await pcmsApi.updateDonationHandoverItemDetails(item.id, {
        item_name: choice.item_name,
        quantity: Number(choice.quantity),
        item_data: editableItemData(item, choice),
      });
      const updatedItem = response?.data || {
        ...item,
        item_name: choice.item_name,
        quantity: Number(choice.quantity),
        item_data: editableItemData(item, choice),
      };
      setItems((current) => current.map((entry) => entry.id === item.id ? updatedItem : entry));
      setChoices((current) => ({
        ...current,
        [item.id]: {
          ...initialChoice(updatedItem),
          department_id: choice.department_id,
          category_id: choice.category_id,
          review_notes: choice.review_notes,
        },
      }));
      setMessage(`${updatedItem.item_name} details saved. Review the corrected information before processing.`);
    } catch (saveError) {
      setError(saveError?.message || 'Unable to save donation item edits.');
    } finally {
      setSavingId(null);
    }
  };

  const review = async (item, decision) => {
    const choice = choices[item.id] || initialChoice(item);
    setSavingId(item.id);
    setError(null);
    setMessage(null);

    try {
      if (hasUnsavedChanges(item, choice)) {
        throw new Error('Save your item edits before approving or rejecting this donation.');
      }
      if (decision === 'approve') {
        if (!choice.department_id) throw new Error('Select the receiving department before approving.');
        if (item.donation_type === 'asset' && !choice.category_id) {
          throw new Error('Select an asset category before approving.');
        }
        const response = await pcmsApi.approveDonationHandoverItem(item.id, {
          department_id: Number(choice.department_id),
          ...(item.donation_type === 'asset' ? {
            category_id: Number(choice.category_id),
            condition: choice.condition,
          } : {}),
          review_notes: choice.review_notes || null,
        });
        const trackingMessage = response?.tracking?.status === 'sent'
          ? ' Alumni portal status was updated.'
          : response?.tracking?.status === 'failed'
            ? ' Alumni status update is queued for retry.'
            : '';
        setMessage(`${item.item_name} was verified and added to ${type === 'asset' ? 'Asset Registry' : 'Supplies Inventory'}.${trackingMessage}`);
      } else {
        if (!choice.review_notes.trim()) throw new Error('Enter a reason before rejecting this donation.');
        const response = await pcmsApi.rejectDonationHandoverItem(item.id, { review_notes: choice.review_notes });
        const trackingMessage = response?.tracking?.status === 'sent'
          ? ' Alumni portal status was updated.'
          : response?.tracking?.status === 'failed'
            ? ' Alumni status update is queued for retry.'
            : '';
        setMessage(`${item.item_name} was rejected.${trackingMessage}`);
      }

      await loadQueue();
      setActiveItemId(null);
      window.dispatchEvent(new Event('pcms:dataChanged'));
    } catch (reviewError) {
      setError(reviewError?.message || 'Unable to update this donation.');
    } finally {
      setSavingId(null);
    }
  };

  const openReviewModal = (item) => {
    setActiveItemId(item.id);
    setError(null);
    setChoices((current) => ({
      ...current,
      [item.id]: current[item.id] || initialChoice(item),
    }));
  };

  const activeItem = items.find((item) => item.id === activeItemId);

  return (
    <section className="supply-requests-section" aria-label={`Pending ${type} donations`}>
      <header className="supply-section-heading donation-review-heading">
        <div>
          <h3>Pending donations</h3>
          <p>Verify the physical item and receiving details before it enters inventory.</p>
        </div>
        <span className="donation-count">{items.length} pending</span>
      </header>

      {error && <div className="form-message error" role="alert">{error}</div>}
      {message && <div className="form-message success" role="status">{message}</div>}

      <div className="table-card donation-review-table-wrap">
        <table className="donation-review-table">
          <thead>
            <tr>
              <th>Report</th>
              <th>Type</th>
              <th>Donated item</th>
              <th>Quantity</th>
              <th>Submitted details</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && items.length === 0 ? (
              <tr><td colSpan="7" className="donation-table-empty">Loading donations...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan="7" className="donation-table-empty">No pending Alumni donations for this module.</td></tr>
            ) : items.map((item) => {
              const details = normalizeItemData(item);
              const summary = item.donation_type === 'asset'
                ? [details.brand, details.model, details.condition]
                : [details.category, details.unit, details.condition];

              return (
                <tr key={item.id}>
                  <td>
                    <strong>{item.report?.campaign_name || 'Alumni donation'}</strong>
                    <small>Report {item.report?.report_reference}</small>
                    <small>Item ref {item.source_item_reference}</small>
                  </td>
                  <td>{item.donation_type === 'asset' ? 'Asset' : 'Supply'}</td>
                  <td>{item.item_name}</td>
                  <td>{item.quantity} {details.unit || ''}</td>
                  <td>{summary.filter(Boolean).join(' · ') || 'No extra details'}</td>
                  <td><span className="donation-status-pill">Pending review</span></td>
                  <td>
                    <button
                      type="button"
                      className="secondary-button donation-review-open-button"
                      onClick={() => openReviewModal(item)}
                    >
                      <Pencil size={14} /> Review / Edit
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeItem && (() => {
        const choice = choices[activeItem.id] || initialChoice(activeItem);
        const changed = hasUnsavedChanges(activeItem, choice);

        return (
          <div className="modal-overlay donation-review-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="donation-review-modal-title">
            <div className="modal-card donation-review-modal">
              <div className="modal-header">
                <div>
                  <h3 id="donation-review-modal-title">Review Alumni donation</h3>
                  <p>{activeItem.report?.campaign_name} · Report {activeItem.report?.report_reference}</p>
                </div>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Close donation review"
                  disabled={savingId === activeItem.id}
                  onClick={() => setActiveItemId(null)}
                >
                  <X size={18} />
                </button>
              </div>

              {error && <div className="form-message error" role="alert">{error}</div>}
              {message && <div className="form-message success" role="status">{message}</div>}

              <div className="donation-review-modal-fields">
                <label>
                  Item name
                  <input
                    value={choice.item_name}
                    maxLength={180}
                    onChange={(event) => updateChoice(activeItem.id, 'item_name', event.target.value)}
                  />
                </label>
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    value={choice.quantity}
                    onChange={(event) => updateChoice(activeItem.id, 'quantity', event.target.value)}
                  />
                </label>

                {editableFields[activeItem.donation_type].map((field) => (
                  <label key={field.key}>
                    {field.label}
                    {field.type === 'condition' ? (
                      <select
                        value={choice.condition}
                        onChange={(event) => updateItemData(activeItem.id, field.key, event.target.value)}
                      >
                        {assetConditions.map((condition) => (
                          <option key={condition} value={condition}>{condition.replaceAll('_', ' ')}</option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        value={choice.item_data?.[field.key] || ''}
                        rows={3}
                        onChange={(event) => updateItemData(activeItem.id, field.key, event.target.value)}
                      />
                    ) : (
                      <input
                        type={field.type}
                        min={field.type === 'number' ? '0' : undefined}
                        step={field.key === 'unit_price' || field.key === 'estimated_value' ? '0.01' : undefined}
                        value={choice.item_data?.[field.key] ?? ''}
                        onChange={(event) => updateItemData(activeItem.id, field.key, event.target.value)}
                      />
                    )}
                  </label>
                ))}

                <label>
                  Receiving department
                  <select
                    value={choice.department_id}
                    onChange={(event) => updateChoice(activeItem.id, 'department_id', event.target.value)}
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>{department.name}</option>
                    ))}
                  </select>
                </label>
                {activeItem.donation_type === 'asset' && (
                  <label>
                    Asset category
                    <select
                      value={choice.category_id}
                      onChange={(event) => updateChoice(activeItem.id, 'category_id', event.target.value)}
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="donation-review-modal-notes">
                  Review notes (required when rejecting)
                  <textarea
                    value={choice.review_notes}
                    rows={3}
                    onChange={(event) => updateChoice(activeItem.id, 'review_notes', event.target.value)}
                  />
                </label>
              </div>

              {changed && <p className="donation-unsaved-note">Save your edits before approving or rejecting.</p>}
              <div className="modal-actions donation-review-modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setActiveItemId(null)}
                  disabled={savingId === activeItem.id}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => saveItemEdits(activeItem)}
                  disabled={savingId === activeItem.id || !changed}
                >
                  {savingId === activeItem.id ? 'Saving...' : 'Save edits'}
                </button>
                <button
                  type="button"
                  className="secondary-button danger"
                  onClick={() => review(activeItem, 'reject')}
                  disabled={savingId === activeItem.id || changed}
                >
                  <X size={15} /> Reject
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => review(activeItem, 'approve')}
                  disabled={savingId === activeItem.id || changed}
                >
                  <Check size={15} /> {savingId === activeItem.id ? 'Processing...' : 'Approve and add'}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
