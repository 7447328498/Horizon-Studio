const NAV_ITEMS = [
  { key: "dashboard", icon: "📊", label: "Dashboard" },
  { key: "projects", icon: "🏗️", label: "Manage Projects" },
  { key: "services", icon: "⚙️", label: "Manage Services" },
  { key: "hero", icon: "🖼️", label: "Homepage Content" },
  { key: "about", icon: "👤", label: "About Page" },
  { key: "testimonials", icon: "💬", label: "Testimonials" },
  { key: "gallery", icon: "🖼️", label: "Gallery" },
  { key: "blog", icon: "📝", label: "Blog / SEO" },
  { key: "contact", icon: "📞", label: "Contact Info" },
  { key: "inquiries", icon: "📬", label: "Inquiries" },
  { key: "profile", icon: "👤", label: "Admin Profile" },
];

export { NAV_ITEMS };

export default function AdminSidebar({
  activeSection,
  onNavigate,
  onLogout,
  isOpen,
  onClose,
}) {
  return (
    <aside className={`admin-sidebar${isOpen ? " is-open" : ""}`}>
      <div className="admin-logo">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <img
              src="/logo-light.png"
              alt="HorizonStudio"
              style={{
                height: "38px",
                width: "auto",
                display: "block",
                marginBottom: "0.5rem",
              }}
            />
            <p style={{ fontSize: "0.75rem", color: "#3a1e0b", textTransform: "uppercase", letterSpacing: "1.5px", margin: 0, fontWeight: 700 }}>
              Admin Panel
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              className="admin-sidebar-close"
              onClick={onClose}
              aria-label="Close navigation"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <nav className="admin-nav">
        {NAV_ITEMS.map((item) => (
          <div
            key={item.key}
            className={`admin-nav-item${
              activeSection === item.key ? " active" : ""
            }`}
            onClick={() => onNavigate(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="admin-logout">
        <button onClick={onLogout}>Logout</button>
      </div>
    </aside>
  );
}
