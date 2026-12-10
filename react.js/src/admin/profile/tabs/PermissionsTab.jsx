import React from "react";

export default function PermissionsTab({ profile }) {
  const permissions = profile?.permissions || {};
  const roles = profile?.roles || ["ROLE_ADMIN", "SUPER_ADMIN"];

  const categoryIcons = {
    Properties: "🏢",
    Projects: "🏗️",
    "Leads & Enquiries": "📬",
    Clients: "👥",
    Marketing: "📢",
    Finance: "💳",
    Administration: "🛡️",
  };

  return (
    <div className="profile-tab-pane">
      <div className="pane-header">
        <div>
          <h3>Real Estate Role & Access Permissions</h3>
          <p>Verified Role-Based Access Control (RBAC) privileges granted to your account</p>
        </div>
        <div className="role-chip-group">
          {roles.map((r) => (
            <span key={r} className="role-active-badge">
              {r}
            </span>
          ))}
        </div>
      </div>

      <div className="rbac-notice-banner">
        <span className="notice-icon">ℹ️</span>
        <div>
          <strong>Enterprise RBAC Policy:</strong> Permissions are assigned according to your real estate administrative role. To modify organizational access levels or request department elevation, contact Horizon Studio Systems Director.
        </div>
      </div>

      <div className="permissions-category-grid">
        {Object.entries(permissions).map(([category, items]) => (
          <div key={category} className="permission-category-card">
            <div className="perm-category-header">
              <span className="perm-cat-icon">{categoryIcons[category] || "📁"}</span>
              <h4>{category}</h4>
              <span className="perm-count-badge">{items.length} enabled</span>
            </div>
            <ul className="perm-items-list">
              {items.map((item, idx) => (
                <li key={idx}>
                  <span className="perm-check">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
