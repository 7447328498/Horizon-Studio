import { useState } from "react";
import { api } from "../api.js";
import {
  formatInquiryDate,
  parseInquiryMessage,
  sortInquiriesNewestFirst,
} from "../utils/inquiries.js";

export default function AdminDashboard({ data, setData, onNavigate }) {
  const [busyId, setBusyId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const inquiries = data?.inquiries ?? [];
  const newInquiries = inquiries.filter((i) => !i.contacted).length;
  const recentInquiries = sortInquiriesNewestFirst(inquiries).slice(0, 8);

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;
    setBusyId(id);
    setErrorMsg("");
    try {
      await api.deleteInquiry(id);
      if (setData) {
        setData((d) => ({
          ...d,
          inquiries: d.inquiries.filter((i) => i.id !== id),
        }));
      }
    } catch (err) {
      setErrorMsg("Failed to delete inquiry: " + (err.message || "Unknown error"));
    } finally {
      setBusyId(null);
    }
  };

  const handleMarkContacted = async (id) => {
    setBusyId(id);
    setErrorMsg("");
    try {
      const updated = await api.markInquiryContacted(id);
      if (setData) {
        setData((d) => ({
          ...d,
          inquiries: d.inquiries.map((i) =>
            i.id === id ? { ...i, ...updated, contacted: true } : i
          ),
        }));
      }
    } catch (err) {
      setErrorMsg("Failed to update inquiry: " + (err.message || "Unknown error"));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* Stat Cards */}
      <div className="dash-grid">
        <div className="dash-card">
          <div className="dash-card-info">
            <div className="dash-card-num">{data?.projects?.length ?? 0}</div>
            <div className="dash-card-label">Total Projects</div>
          </div>
          <div className="dash-card-icon-wrap">🏗️</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-info">
            <div className="dash-card-num">{inquiries.length}</div>
            <div className="dash-card-label">Total Inquiries</div>
          </div>
          <div className="dash-card-icon-wrap">📬</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-info">
            <div className="dash-card-num">{data?.blogs?.length ?? 0}</div>
            <div className="dash-card-label">Blog Posts</div>
          </div>
          <div className="dash-card-icon-wrap">📝</div>
        </div>
        <div className="dash-card">
          <div className="dash-card-info">
            <div className="dash-card-num">{data?.testimonials?.length ?? 0}</div>
            <div className="dash-card-label">Testimonials</div>
          </div>
          <div className="dash-card-icon-wrap">⭐</div>
        </div>
      </div>

      {/* New Inquiries Alert */}
      {newInquiries > 0 && (
        <div
          style={{
            padding: "1rem 1.5rem",
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "6px",
            marginBottom: "1.25rem",
            fontSize: ".85rem",
            color: "#8B6914",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            🔔 You have <strong>{newInquiries}</strong> new unread{" "}
            {newInquiries === 1 ? "inquiry" : "inquiries"}.
          </div>
          {onNavigate && (
            <button
              type="button"
              className="action-btn"
              onClick={() => onNavigate("inquiries")}
              style={{ marginRight: 0 }}
            >
              Manage Inquiries →
            </button>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="inq-banner error" role="alert" style={{ marginBottom: "1.25rem" }}>
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg("")}
            aria-label="Dismiss error"
            style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", fontSize: "1rem" }}
          >
            ×
          </button>
        </div>
      )}

      {/* Recent Inquiries Table */}
      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Recent Inquiries</h2>
          {onNavigate && inquiries.length > 0 && (
            <button
              type="button"
              className="action-btn"
              onClick={() => onNavigate("inquiries")}
              style={{ marginRight: 0 }}
            >
              View All ({inquiries.length}) →
            </button>
          )}
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Message</th>
              <th>Date</th>
              <th>Status</th>
              <th style={{ width: "175px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentInquiries.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "#999", padding: "2.5rem" }}>
                  No inquiries yet. They will appear here when visitors submit the contact form.
                </td>
              </tr>
            ) : (
              recentInquiries.map((i) => {
                const isBusy = busyId === i.id;
                const { projectType, budget, body } = parseInquiryMessage(i.message);
                return (
                  <tr key={i.id}>
                    <td>
                      <strong>{i.name}</strong>
                    </td>
                    <td>
                      <div>
                        <a href={`tel:${i.phone}`} style={{ color: "inherit", textDecoration: "none", fontWeight: 500 }}>
                          {i.phone}
                        </a>
                      </div>
                      {i.email && (
                        <div style={{ fontSize: ".75rem", color: "#887465", marginTop: "0.15rem" }}>
                          {i.email}
                        </div>
                      )}
                    </td>
                    <td style={{ maxWidth: "300px" }} title={body || i.message}>
                      {(projectType || budget) && (
                        <div className="inq-meta-tags" style={{ marginBottom: "0.35rem" }}>
                          {projectType && (
                            <span className="inq-meta-tag is-compact">{projectType}</span>
                          )}
                          {budget && (
                            <span className="inq-meta-tag is-budget is-compact">{budget}</span>
                          )}
                        </div>
                      )}
                      <div
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {body || "No additional message"}
                      </div>
                    </td>
                    <td style={{ whiteSpace: "nowrap", fontSize: ".8rem", color: "#6f5a4a" }}>
                      {formatInquiryDate(i)}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          i.contacted ? "badge-green" : "badge-gold"
                        }`}
                      >
                        {i.contacted ? "Contacted" : "New"}
                      </span>
                    </td>
                    <td>
                      {!i.contacted && (
                        <button
                          type="button"
                          className="action-btn"
                          title="Mark as Contacted"
                          disabled={isBusy}
                          onClick={() => handleMarkContacted(i.id)}
                        >
                          ✓
                        </button>
                      )}
                      <button
                        type="button"
                        className="action-btn del"
                        title="Delete Inquiry"
                        disabled={isBusy}
                        onClick={() => handleDeleteInquiry(i.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
