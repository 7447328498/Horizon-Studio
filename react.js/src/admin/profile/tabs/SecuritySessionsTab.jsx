import React, { useState, useEffect } from "react";
import { api } from "../../../api.js";

export default function SecuritySessionsTab({
  profile,
  onOpenPasswordModal,
  onOpenTwoFactorModal,
}) {
  const [sessions, setSessions] = useState([]);
  const [loginHistory, setLoginHistory] = useState({ content: [], totalPages: 1, totalElements: 0 });
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [actionMsg, setActionMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    let ignore = false;
    async function fetchSecurityData() {
      try {
        const [sessionsData, historyData] = await Promise.all([
          api.getSessions().catch(() => []),
          api.getLoginHistory(page, 10).catch(() => null),
        ]);
        if (!ignore) {
          setSessions(Array.isArray(sessionsData) ? sessionsData : []);
          if (historyData) setLoginHistory(historyData);
        }
      } catch (err) {
        console.warn("Could not load security sessions data", err);
      } finally {
        if (!ignore) {
          setLoadingSessions(false);
          setLoadingHistory(false);
        }
      }
    }
    fetchSecurityData();
    return () => { ignore = true; };
  }, [page, refreshTrigger]);

  const handleRevokeSession = async (sessionId) => {
    if (!window.confirm("Are you sure you want to revoke this session? The device will be logged out.")) return;
    try {
      await api.revokeSession(sessionId);
      setActionMsg("Session revoked successfully.");
      setTimeout(() => setActionMsg(""), 4000);
      setRefreshTrigger((r) => r + 1);
    } catch (err) {
      setErrorMsg(err.message || "Failed to revoke session.");
    }
  };

  const handleRevokeOtherSessions = async () => {
    if (!window.confirm("Are you sure you want to log out of all other devices?")) return;
    try {
      await api.revokeOtherSessions();
      setActionMsg("All other active sessions have been revoked.");
      setTimeout(() => setActionMsg(""), 4000);
      setRefreshTrigger((r) => r + 1);
    } catch (err) {
      setErrorMsg(err.message || "Failed to revoke sessions.");
    }
  };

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

  // Filter login history
  const filteredHistory = (loginHistory.content || []).filter((item) => {
    if (statusFilter === "ALL") return true;
    return item.status === statusFilter;
  });

  return (
    <div className="profile-tab-pane">
      {actionMsg && <div className="profile-alert profile-alert-success">{actionMsg}</div>}
      {errorMsg && <div className="profile-alert profile-alert-danger">{errorMsg}</div>}

      {/* Row 1: Password & 2FA overview cards */}
      <div className="security-cards-grid">
        {/* Password Card */}
        <div className="sec-feature-card">
          <div className="sec-feature-header">
            <span className="sec-icon">🔑</span>
            <div>
              <h4>Account Password</h4>
              <p>Strong passwords protect confidential customer leads and project financials</p>
            </div>
          </div>
          <div className="sec-feature-body">
            <span className="sec-status-good">✓ Password is configured</span>
            <button
              type="button"
              className="btn-primary-outline"
              onClick={onOpenPasswordModal}
            >
              Update Password
            </button>
          </div>
        </div>

        {/* 2FA Card */}
        <div className="sec-feature-card">
          <div className="sec-feature-header">
            <span className="sec-icon">🛡️</span>
            <div>
              <h4>Two-Factor Authentication (2FA)</h4>
              <p>RFC 6238 time-based one-time password (TOTP) standard</p>
            </div>
          </div>
          <div className="sec-feature-body">
            {profile?.twoFactorEnabled ? (
              <span className="sec-status-good">● 2FA Active & Enforced</span>
            ) : (
              <span className="sec-status-warn">● Not configured (Recommended)</span>
            )}
            <button
              type="button"
              className="btn-primary-outline"
              onClick={onOpenTwoFactorModal}
            >
              {profile?.twoFactorEnabled ? "Manage 2FA / Recovery" : "Enable 2FA"}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Active Sessions */}
      <div className="security-section-box">
        <div className="sec-section-header">
          <div>
            <h4>Active Sessions & Devices</h4>
            <p>Active signed-in devices authorized for your administrator account</p>
          </div>
          {sessions.length > 1 && (
            <button
              type="button"
              className="btn-danger-outline"
              onClick={handleRevokeOtherSessions}
            >
              Log Out All Other Devices
            </button>
          )}
        </div>

        {loadingSessions ? (
          <div className="profile-loading-inline">Loading active sessions...</div>
        ) : sessions.length === 0 ? (
          <div className="empty-state-card">No other active sessions detected.</div>
        ) : (
          <div className="sessions-list">
            {sessions.map((s) => (
              <div key={s.id || s.sessionId} className={`session-card ${s.isCurrent ? "current-session" : ""}`}>
                <div className="session-icon">
                  {s.device?.toLowerCase().includes("mobile") || s.os?.toLowerCase().includes("ios") || s.os?.toLowerCase().includes("android") ? "📱" : "💻"}
                </div>
                <div className="session-info">
                  <div className="session-title-row">
                    <strong>{s.device || "Workstation"}</strong>
                    {s.isCurrent && <span className="current-device-chip">Current Session</span>}
                  </div>
                  <p className="session-specs">
                    {s.browser} on {s.os} • IP: <code>{s.ipAddress || "127.0.0.1"}</code>
                  </p>
                  <p className="session-location">📍 {s.location || "Pune, Maharashtra, India"}</p>
                </div>
                <div className="session-meta">
                  <span className="session-time">Signed in: {formatDate(s.loginTime)}</span>
                  {!s.isCurrent && (
                    <button
                      type="button"
                      className="btn-revoke"
                      onClick={() => handleRevokeSession(s.sessionId)}
                    >
                      Revoke
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Row 3: Login History */}
      <div className="security-section-box">
        <div className="sec-section-header">
          <div>
            <h4>Sign-in History & Audit Logs</h4>
            <p>Detailed historical sign-in attempts recorded by the authentication gateway</p>
          </div>
          <div className="filter-button-group">
            <button
              type="button"
              className={`filter-btn ${statusFilter === "ALL" ? "active" : ""}`}
              onClick={() => setStatusFilter("ALL")}
            >
              All ({loginHistory.totalElements || 0})
            </button>
            <button
              type="button"
              className={`filter-btn ${statusFilter === "SUCCESS" ? "active" : ""}`}
              onClick={() => setStatusFilter("SUCCESS")}
            >
              Success
            </button>
            <button
              type="button"
              className={`filter-btn ${statusFilter === "FAILED" ? "active" : ""}`}
              onClick={() => setStatusFilter("FAILED")}
            >
              Failed
            </button>
          </div>
        </div>

        {loadingHistory ? (
          <div className="profile-loading-inline">Loading login history...</div>
        ) : filteredHistory.length === 0 ? (
          <div className="empty-state-card">No login records found for this filter.</div>
        ) : (
          <div className="profile-table-wrapper">
            <table className="profile-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Status</th>
                  <th>IP Address</th>
                  <th>Device & Browser</th>
                  <th>Location</th>
                  <th>Method</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((item) => (
                  <tr key={item.id}>
                    <td>{formatDate(item.timestamp)}</td>
                    <td>
                      <span className={`status-pill ${item.status === "SUCCESS" ? "status-success" : "status-danger"}`}>
                        {item.status}
                      </span>
                    </td>
                    <td><code>{item.ipAddress}</code></td>
                    <td>{item.device} ({item.browser})</td>
                    <td>{item.location}</td>
                    <td>
                      <span className="method-pill">{item.authMethod || "PASSWORD"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {loginHistory.totalPages > 1 && (
          <div className="profile-pagination">
            <button
              type="button"
              disabled={page <= 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="btn-page"
            >
              ← Previous
            </button>
            <span>Page {page + 1} of {loginHistory.totalPages}</span>
            <button
              type="button"
              disabled={page >= loginHistory.totalPages - 1}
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
