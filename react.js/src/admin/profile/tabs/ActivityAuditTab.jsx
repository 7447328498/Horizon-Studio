import React, { useState, useEffect } from "react";
import { api } from "../../../api.js";

export default function ActivityAuditTab({ profile, onLogout }) {
  const [logs, setLogs] = useState({ content: [], totalPages: 1, totalElements: 0 });
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let ignore = false;
    async function fetchLogs() {
      try {
        const data = await api.getActivityLogs(page, 15);
        if (!ignore) setLogs(data || { content: [], totalPages: 1, totalElements: 0 });
      } catch (err) {
        console.warn("Could not load activity logs", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchLogs();
    return () => { ignore = true; };
  }, [page]);

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const filteredLogs = (logs.content || []).filter((item) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      (item.action && item.action.toLowerCase().includes(term)) ||
      (item.description && item.description.toLowerCase().includes(term)) ||
      (item.entityType && item.entityType.toLowerCase().includes(term)) ||
      (item.ipAddress && item.ipAddress.toLowerCase().includes(term))
    );
  });

  return (
    <div className="profile-tab-pane">
      {/* Account Details Summary */}
      <div className="account-info-box">
        <div className="account-info-header">
          <span className="account-icon">📋</span>
          <div>
            <h4>Horizon Studio Administrator Account</h4>
            <p>Cryptographic identity and enterprise authentication ledger</p>
          </div>
          <button type="button" className="btn-danger-outline" onClick={onLogout}>
            Sign Out of Account
          </button>
        </div>

        <div className="account-details-grid">
          <div className="account-metric-item">
            <span className="acc-label">Account ID:</span>
            <span className="acc-val">HS-ADM-{profile?.id || "001"}</span>
          </div>
          <div className="account-metric-item">
            <span className="acc-label">Username:</span>
            <span className="acc-val"><code>{profile?.username}</code></span>
          </div>
          <div className="account-metric-item">
            <span className="acc-label">Primary Role:</span>
            <span className="acc-val">{profile?.role || "SUPER_ADMIN"}</span>
          </div>
          <div className="account-metric-item">
            <span className="acc-label">Created Date:</span>
            <span className="acc-val">{formatDate(profile?.createdAt)}</span>
          </div>
          <div className="account-metric-item">
            <span className="acc-label">Security Tier:</span>
            <span className="acc-val text-emerald">Enterprise Level 3</span>
          </div>
          <div className="account-metric-item">
            <span className="acc-label">MahaRERA Binding:</span>
            <span className="acc-val">{profile?.reraNumber || "P52100028471"}</span>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="security-section-box">
        <div className="sec-section-header">
          <div>
            <h4>Admin Activity & Security Audit Trail</h4>
            <p>Immutable event log of administrative modifications and security occurrences</p>
          </div>
          <div className="search-input-wrap">
            <input
              type="text"
              placeholder="Search actions or IP..."
              className="profile-input profile-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="profile-loading-inline">Loading activity trail...</div>
        ) : filteredLogs.length === 0 ? (
          <div className="empty-state-card">
            No activity log entries found {searchTerm ? `matching "${searchTerm}"` : "yet"}.
          </div>
        ) : (
          <div className="profile-table-wrapper">
            <table className="profile-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Action</th>
                  <th>Entity</th>
                  <th>Description</th>
                  <th>IP Address</th>
                  <th>Device</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id}>
                    <td>{formatDate(log.timestamp)}</td>
                    <td>
                      <span className="action-tag">{log.action}</span>
                    </td>
                    <td>
                      <span className="entity-tag">{log.entityType || "SYSTEM"}</span>
                    </td>
                    <td>{log.description}</td>
                    <td><code>{log.ipAddress}</code></td>
                    <td>{log.device || "Browser"}</td>
                    <td>
                      <span className={`status-pill ${log.status === "SUCCESS" ? "status-success" : "status-danger"}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {logs.totalPages > 1 && (
          <div className="profile-pagination">
            <button
              type="button"
              disabled={page <= 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="btn-page"
            >
              ← Previous
            </button>
            <span>Page {page + 1} of {logs.totalPages}</span>
            <button
              type="button"
              disabled={page >= logs.totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
              className="btn-page"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
