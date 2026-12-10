import React from "react";

export default function ProfileHeader({
  profile,
  onOpenAvatarModal,
  onOpenPasswordModal,
  onOpenTwoFactorModal,
  onTabChange,
}) {
  if (!profile) return null;

  const completion = profile.profileCompletionPercentage || 0;
  const completionColor =
    completion >= 80 ? "#10B981" : completion >= 50 ? "#F59E0B" : "#EF4444";

  const formatDate = (dateStr) => {
    if (!dateStr) return "Just now";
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

  return (
    <div className="profile-hero-card">
      <div className="profile-hero-main">
        {/* Avatar with status and edit trigger */}
        <div className="profile-avatar-wrap">
          <div className="profile-avatar-frame" onClick={onOpenAvatarModal}>
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.displayName || profile.username}
                className="profile-avatar-image"
              />
            ) : (
              <div className="profile-avatar-fallback">
                {profile.firstName && profile.lastName
                  ? `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase()
                  : (profile.displayName || profile.username || "HS").slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="profile-avatar-overlay">
              <span>📷 Change</span>
            </div>
          </div>
          <span className="profile-online-badge" title="Account Active" />
        </div>

        {/* Identity & Core Details */}
        <div className="profile-identity">
          <div className="profile-identity-header">
            <h2 className="profile-name">
              {profile.displayName || `${profile.firstName || ""} ${profile.lastName || ""}`.trim() || profile.username}
            </h2>
            <span className="profile-badge-role">
              {profile.role || "SUPER_ADMIN"}
            </span>
            {profile.accountStatus === "ACTIVE" && (
              <span className="profile-badge-status status-active">● Active</span>
            )}
            {profile.emailVerified && (
              <span className="profile-badge-verified" title="Verified Administrator Email">
                ✓ Verified Email
              </span>
            )}
          </div>

          <p className="profile-designation">
            <span className="profile-title-highlight">{profile.designation || "Super Administrator"}</span>
            <span className="profile-dot-separator">•</span>
            <span className="profile-department">{profile.department || "Executive Management"}</span>
            <span className="profile-dot-separator">•</span>
            <span className="profile-company">{profile.companyName || "Horizon Studio"}</span>
          </p>

          <div className="profile-meta-tags">
            <span className="meta-tag">
              📍 {profile.city || "Pune"}, {profile.state || "Maharashtra"}
            </span>
            <span className="meta-tag">
              📧 {profile.email || "admin@horizonstudio-pune.com"}
            </span>
            <span className="meta-tag">
              📞 {profile.phone || "+91 8010790030"}
            </span>
            <span className="meta-tag rera-tag">
              🏛️ RERA: {profile.reraNumber || "P52100028471"}
            </span>
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="profile-hero-actions">
          <button
            type="button"
            className="hero-action-btn btn-hero-primary"
            onClick={() => onTabChange("personal")}
          >
            ✏️ Edit Profile
          </button>
          <button
            type="button"
            className="hero-action-btn btn-hero-secondary"
            onClick={onOpenPasswordModal}
          >
            🔑 Change Password
          </button>
          <button
            type="button"
            className="hero-action-btn btn-hero-secondary"
            onClick={onOpenTwoFactorModal}
          >
            🛡️ 2FA: {profile.twoFactorEnabled ? "Active" : "Setup"}
          </button>
        </div>
      </div>

      {/* Completion Bar & Key Indicators */}
      <div className="profile-hero-footer">
        <div className="profile-completion-section">
          <div className="completion-label-row">
            <span>Profile Completion</span>
            <strong>{completion}%</strong>
          </div>
          <div className="completion-track">
            <div
              className="completion-fill"
              style={{ width: `${completion}%`, backgroundColor: completionColor }}
            />
          </div>
        </div>

        <div className="profile-quick-metrics">
          <div className="metric-pill">
            <span className="metric-title">Last Sign In:</span>
            <span className="metric-val">{formatDate(profile.lastLogin)}</span>
          </div>
          <div className="metric-pill">
            <span className="metric-title">2FA Protection:</span>
            <span className={`metric-val ${profile.twoFactorEnabled ? "text-emerald" : "text-amber"}`}>
              {profile.twoFactorEnabled ? "Enabled (RFC 6238)" : "Not Enabled"}
            </span>
          </div>
          <div className="metric-pill">
            <span className="metric-title">Account Since:</span>
            <span className="metric-val">{formatDate(profile.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
