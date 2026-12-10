import { useState, useMemo } from "react";
import { api } from "../api.js";
import {
  formatInquiryDate,
  formatWhatsAppUrl,
  getInitials,
  parseInquiryMessage,
  sortInquiriesNewestFirst,
} from "../utils/inquiries.js";

export default function AdminInquiries({ inquiries = [], setData }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [busyId, setBusyId] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [banner, setBanner] = useState(null);

  const list = useMemo(
    () => (Array.isArray(inquiries) ? inquiries : []),
    [inquiries]
  );
  const totalCount = list.length;
  const newCount = list.filter((i) => !i.contacted).length;
  const contactedCount = totalCount - newCount;
  const responseRate =
    totalCount > 0 ? Math.round((contactedCount / totalCount) * 100) : 0;

  const visibleInquiries = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = list.filter((item) => {
      if (filter === "new" && item.contacted) return false;
      if (filter === "contacted" && !item.contacted) return false;
      if (!query) return true;
      return [item.name, item.phone, item.email, item.message].some((field) =>
        String(field || "").toLowerCase().includes(query)
      );
    });

    const newestFirst = sortInquiriesNewestFirst(filtered);
    return sortOrder === "oldest" ? newestFirst.reverse() : newestFirst;
  }, [list, filter, search, sortOrder]);

  const handleToggleContacted = async (inquiry) => {
    const nextContacted = !inquiry.contacted;
    setBusyId(inquiry.id);
    setBanner(null);
    try {
      const updated = await api.updateInquiryStatus(inquiry.id, nextContacted);
      setData((d) => ({
        ...d,
        inquiries: d.inquiries.map((item) =>
          item.id === inquiry.id ? { ...item, ...updated, contacted: nextContacted } : item
        ),
      }));
      setBanner({
        type: "success",
        text: nextContacted
          ? `Marked ${inquiry.name}'s inquiry as contacted.`
          : `Reopened ${inquiry.name}'s inquiry as new.`,
      });
    } catch (err) {
      setBanner({
        type: "error",
        text: "Failed to update inquiry status: " + (err.message || "Unknown error"),
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (inquiry) => {
    if (!window.confirm(`Delete inquiry from "${inquiry.name}"?`)) return;
    setBusyId(inquiry.id);
    setBanner(null);
    try {
      await api.deleteInquiry(inquiry.id);
      setData((d) => ({
        ...d,
        inquiries: d.inquiries.filter((item) => item.id !== inquiry.id),
      }));
      setBanner({
        type: "success",
        text: `Deleted inquiry from ${inquiry.name}.`,
      });
    } catch (err) {
      setBanner({
        type: "error",
        text: "Failed to delete inquiry: " + (err.message || "Unknown error"),
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setBanner(null);
    try {
      const fresh = await api.getInquiries();
      if (Array.isArray(fresh)) {
        setData((d) => ({ ...d, inquiries: fresh }));
      }
      setBanner({ type: "success", text: "Inquiries synced with server." });
    } catch (err) {
      setBanner({
        type: "error",
        text: "Could not refresh inquiries: " + (err.message || "Unknown error"),
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleCopy = async (key, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      setBanner({ type: "error", text: "Clipboard copy is unavailable in this browser." });
    }
  };

  const resetFilters = () => {
    setFilter("all");
    setSearch("");
  };

  return (
    <div className="inq-page">
      {/* Summary KPI Cards */}
      <div className="inq-stats-grid">
        <div className="inq-stat-card">
          <div>
            <div className="inq-stat-num">{totalCount}</div>
            <div className="inq-stat-label">Total Inquiries</div>
          </div>
          <div className="inq-stat-icon">📬</div>
        </div>
        <div className="inq-stat-card is-new">
          <div>
            <div className="inq-stat-num">{newCount}</div>
            <div className="inq-stat-label">Awaiting Reply</div>
          </div>
          <div className="inq-stat-icon">🔔</div>
        </div>
        <div className="inq-stat-card is-contacted">
          <div>
            <div className="inq-stat-num">{contactedCount}</div>
            <div className="inq-stat-label">Contacted</div>
          </div>
          <div className="inq-stat-icon">✅</div>
        </div>
        <div className="inq-stat-card is-rate">
          <div>
            <div className="inq-stat-num">{responseRate}%</div>
            <div className="inq-stat-label">Response Rate</div>
          </div>
          <div className="inq-stat-icon">📈</div>
        </div>
      </div>

      {/* Feedback Banner */}
      {banner && (
        <div className={`inq-banner ${banner.type}`} role="status">
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            aria-label="Dismiss notification"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "inherit",
              fontSize: "1rem",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Filter & Search Toolbar */}
      <div className="inq-toolbar">
        <div className="inq-filter-tabs" role="tablist" aria-label="Filter inquiries">
          {[
            { key: "all", label: "All", count: totalCount },
            { key: "new", label: "New", count: newCount },
            { key: "contacted", label: "Contacted", count: contactedCount },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={filter === tab.key}
              className={`inq-filter-tab${filter === tab.key ? " active" : ""}`}
              onClick={() => setFilter(tab.key)}
            >
              <span>{tab.label}</span>
              <span className="inq-tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="inq-toolbar-controls">
          <div className="inq-search-wrap">
            <span className="inq-search-icon">🔍</span>
            <input
              type="text"
              className="inq-search-input"
              placeholder="Search name, phone, email, message..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="inq-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <select
            className="inq-sort-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort inquiries"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

          <button
            type="button"
            className="inq-link-btn"
            onClick={handleRefresh}
            disabled={refreshing}
            title="Refresh inquiries from server"
          >
            {refreshing ? "Syncing..." : "↻ Refresh"}
          </button>
        </div>
      </div>

      {/* Inquiry List / Empty States */}
      {totalCount === 0 ? (
        <div className="inq-empty">
          <div className="inq-empty-icon">📭</div>
          <h3>No inquiries yet</h3>
          <p>
            Visitor messages submitted from the website contact form will appear here for follow-up.
          </p>
        </div>
      ) : visibleInquiries.length === 0 ? (
        <div className="inq-empty">
          <div className="inq-empty-icon">🔎</div>
          <h3>No matching inquiries</h3>
          <p style={{ marginBottom: "1rem" }}>
            Try clearing your search term or switching the status filter.
          </p>
          <button type="button" className="action-btn" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="inq-list">
          {visibleInquiries.map((i) => {
            const isBusy = busyId === i.id;
            const whatsappUrl = formatWhatsAppUrl(i.phone);
            const phoneCopyKey = `phone-${i.id}`;
            const emailCopyKey = `email-${i.id}`;
            const { projectType, budget, body } = parseInquiryMessage(i.message);

            return (
              <article
                key={i.id}
                className={`inquiry-card${i.contacted ? " is-contacted" : ""}`}
              >
                <div className="inq-header">
                  <div className="inq-sender-wrap">
                    <div className="inq-avatar" aria-hidden="true">
                      {getInitials(i.name)}
                    </div>
                    <div className="inq-sender-meta">
                      <div className="inq-sender-title">
                        <span className="inq-name">{i.name}</span>
                        <span
                          className={`badge ${i.contacted ? "badge-green" : "badge-gold"}`}
                        >
                          {i.contacted ? "Contacted" : "New"}
                        </span>
                      </div>
                      <span className="inq-date">🕒 {formatInquiryDate(i)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="action-btn del"
                    onClick={() => handleDelete(i)}
                    disabled={isBusy}
                    style={{ marginRight: 0 }}
                  >
                    Delete
                  </button>
                </div>

                {(projectType || budget) && (
                  <div className="inq-meta-tags">
                    {projectType && (
                      <span className="inq-meta-tag">
                        <span className="inq-meta-key">Project Type:</span>{" "}
                        <strong>{projectType}</strong>
                      </span>
                    )}
                    {budget && (
                      <span className="inq-meta-tag is-budget">
                        <span className="inq-meta-key">Estimated Budget:</span>{" "}
                        <strong>{budget}</strong>
                      </span>
                    )}
                  </div>
                )}

                <div className="inq-msg-box">
                  <div className="inq-msg-label">Project Scope &amp; Message</div>
                  <p className="inq-msg">
                    {body || (
                      <span style={{ color: "#887465", fontStyle: "italic" }}>
                        No additional message provided.
                      </span>
                    )}
                  </p>
                </div>

                <div className="inq-footer-row">
                  <div className="inq-contacts">
                    {i.phone && (
                      <button
                        type="button"
                        className="inq-contact-pill"
                        style={{ cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}
                        onClick={() => handleCopy(phoneCopyKey, i.phone)}
                        title="Click to copy phone number"
                      >
                        <span>📞 {i.phone}</span>
                        <span style={{ fontSize: "0.7rem", color: "#8A4F24" }}>
                          {copiedKey === phoneCopyKey ? "Copied!" : "Copy"}
                        </span>
                      </button>
                    )}

                    {i.email && (
                      <button
                        type="button"
                        className="inq-contact-pill"
                        style={{ cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}
                        onClick={() => handleCopy(emailCopyKey, i.email)}
                        title="Click to copy email address"
                      >
                        <span>✉️ {i.email}</span>
                        <span style={{ fontSize: "0.7rem", color: "#8A4F24" }}>
                          {copiedKey === emailCopyKey ? "Copied!" : "Copy"}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="inq-actions">
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => handleToggleContacted(i)}
                      disabled={isBusy}
                    >
                      {isBusy
                        ? "Updating..."
                        : i.contacted
                        ? "↺ Reopen as New"
                        : "✓ Mark as Contacted"}
                    </button>

                    {i.phone && (
                      <a href={`tel:${i.phone}`} className="inq-link-btn">
                        📞 Call
                      </a>
                    )}

                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inq-link-btn whatsapp"
                      >
                        💬 WhatsApp
                      </a>
                    )}

                    {i.email && (
                      <a href={`mailto:${i.email}`} className="inq-link-btn">
                        ✉️ Email
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
