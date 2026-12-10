import { useState } from "react";
import AdminSidebar, { NAV_ITEMS } from "./AdminSidebar.jsx";
import AdminDashboard    from "./AdminDashboard.jsx";
import AdminProjects     from "./AdminProjects.jsx";
import AdminServices     from "./AdminServices.jsx";
import AdminHero         from "./AdminHero.jsx";
import AdminAbout        from "./AdminAbout.jsx";
import AdminTestimonials from "./AdminTestimonials.jsx";
import AdminGallery      from "./AdminGallery.jsx";
import AdminBlog         from "./AdminBlog.jsx";
import AdminContact      from "./AdminContact.jsx";
import AdminInquiries    from "./AdminInquiries.jsx";
import AdminProfilePage  from "./profile/AdminProfilePage.jsx";

export default function AdminPanel({ data, setData, onExit, onLogout, initialSection = "dashboard" }) {
  const [section, setSection] = useState(initialSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLabel =
    NAV_ITEMS.find((n) => n.key === section)?.label || "Dashboard";

  const handleNavigate = (key) => {
    setSection(key);
    setMobileMenuOpen(false);
  };

  const renderSection = () => {
    switch (section) {
      case "dashboard":    return <AdminDashboard    data={data} setData={setData} onNavigate={handleNavigate} />;
      case "projects":     return <AdminProjects     projects={data.projects}         setData={setData} />;
      case "services":     return <AdminServices     services={data.services}         setData={setData} />;
      case "hero":         return <AdminHero         hero={data.hero} homeVideo={data.homeVideo} setData={setData} />;
      case "about":        return <AdminAbout        about={data.about}               setData={setData} />;
      case "testimonials": return <AdminTestimonials testimonials={data.testimonials} setData={setData} />;
      case "gallery":      return <AdminGallery      gallery={data.gallery}           setData={setData} />;
      case "blog":         return <AdminBlog         blogs={data.blogs}               setData={setData} />;
      case "contact":      return <AdminContact      contact={data.contact}           setData={setData} />;
      case "inquiries":    return <AdminInquiries    inquiries={data.inquiries}       setData={setData} />;
      case "profile":      return <AdminProfilePage  onLogout={onLogout} />;
      default:             return null;
    }
  };

  return (
    <div className={`admin-layout${mobileMenuOpen ? " sidebar-open" : ""}`}>
      {mobileMenuOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <AdminSidebar
        activeSection={section}
        onNavigate={handleNavigate}
        onLogout={onLogout}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="admin-main">
        {/* Top bar */}
        <div className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-toggle"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              ☰
            </button>
            <h1>{currentLabel}</h1>
          </div>
          <div className="admin-topbar-right">
            <button
              type="button"
              className={`admin-topbar-profile-chip ${section === "profile" ? "active" : ""}`}
              onClick={() => handleNavigate("profile")}
              title="Admin Profile & Settings"
            >
              <span className="profile-chip-avatar">👤</span>
              <span className="profile-chip-text">Profile</span>
            </button>
            <span className="admin-topbar-meta">HorizonStudio</span>
            <button className="view-site-btn" onClick={onExit}>
              ← View Site
            </button>
          </div>
        </div>

        {/* Page content */}
        <div className="admin-content">{renderSection()}</div>
      </div>
    </div>
  );
}
