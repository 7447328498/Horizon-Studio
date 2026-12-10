import React, { useState, useEffect } from "react";
import { api } from "../../api.js";
import ProfileHeader from "./ProfileHeader.jsx";
import PersonalInfoTab from "./tabs/PersonalInfoTab.jsx";
import CompanyInfoTab from "./tabs/CompanyInfoTab.jsx";
import SecuritySessionsTab from "./tabs/SecuritySessionsTab.jsx";
import PermissionsTab from "./tabs/PermissionsTab.jsx";
import NotificationsTab from "./tabs/NotificationsTab.jsx";
import PreferencesTab from "./tabs/PreferencesTab.jsx";
import ActivityAuditTab from "./tabs/ActivityAuditTab.jsx";
import ChangePasswordModal from "./modals/ChangePasswordModal.jsx";
import TwoFactorModal from "./modals/TwoFactorModal.jsx";
import AvatarUploadModal from "./modals/AvatarUploadModal.jsx";

const TABS = [
  { id: "personal", label: "Personal Information", icon: "👤" },
  { id: "company", label: "Company & RERA", icon: "🏢" },
  { id: "security", label: "Security & Sessions", icon: "🔐" },
  { id: "permissions", label: "Role & Access", icon: "🛡️" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "preferences", label: "Preferences", icon: "⚙️" },
  { id: "audit", label: "Activity Audit", icon: "📜" },
];

export default function AdminProfilePage({ onLogout }) {
  const [activeTab, setActiveTab] = useState("personal");
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [globalBanner, setGlobalBanner] = useState("");
  const [error, setError] = useState("");

  // Modals
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [twoFactorModalOpen, setTwoFactorModalOpen] = useState(false);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);

  const [refreshIndex, setRefreshIndex] = useState(0);
  const reloadProfile = () => setRefreshIndex((i) => i + 1);

  useEffect(() => {
    let ignore = false;
    async function fetchProfile() {
      try {
        const data = await api.getProfile();
        if (!ignore) setProfile(data);
      } catch (err) {
        console.error("Failed to load admin profile", err);
        if (!ignore) setError(err.message || "Failed to load admin profile. Please ensure you are logged in.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchProfile();
    return () => { ignore = true; };
  }, [refreshIndex]);

  const showBanner = (msg) => {
    setGlobalBanner(msg);
    setTimeout(() => setGlobalBanner(""), 6000);
  };

  const handleProfileUpdated = (updated) => {
    setProfile(updated);
    showBanner("Profile updated successfully!");
  };

  if (loading && !profile) {
    return (
      <div className="admin-profile-page">
        <div className="profile-loading-screen">
          <div className="profile-spinner" />
          <p>Loading Horizon Studio Real Estate Admin Profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-profile-page">
      {/* Page Header */}
      <div className="profile-page-title-row">
        <div>
          <h2>Real Estate Admin Profile & Account Management</h2>
          <p>Manage your Horizon Studio administrator identity, security credentials, corporate RERA information, and workspace preferences.</p>
        </div>
      </div>

      {globalBanner && (
        <div className="profile-global-banner">
          <span>✓ {globalBanner}</span>
          <button type="button" onClick={() => setGlobalBanner("")}>✕</button>
        </div>
      )}

      {error && (
        <div className="profile-alert profile-alert-danger">
          <span>{error}</span>
          <button type="button" className="btn-secondary" style={{ marginLeft: "1rem" }} onClick={reloadProfile}>
            Retry
          </button>
        </div>
      )}

      {/* Hero Overview Card */}
      <ProfileHeader
        profile={profile}
        onOpenAvatarModal={() => setAvatarModalOpen(true)}
        onOpenPasswordModal={() => setPasswordModalOpen(true)}
        onOpenTwoFactorModal={() => setTwoFactorModalOpen(true)}
        onTabChange={(tabId) => setActiveTab(tabId)}
      />

      {/* Tabs Navigation */}
      <div className="profile-nav-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`profile-tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="profile-tab-content-container">
        {activeTab === "personal" && (
          <PersonalInfoTab
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
        )}

        {activeTab === "company" && (
          <CompanyInfoTab
            profile={profile}
            onProfileUpdated={handleProfileUpdated}
          />
        )}

        {activeTab === "security" && (
          <SecuritySessionsTab
            profile={profile}
            onOpenPasswordModal={() => setPasswordModalOpen(true)}
            onOpenTwoFactorModal={() => setTwoFactorModalOpen(true)}
          />
        )}

        {activeTab === "permissions" && (
          <PermissionsTab profile={profile} />
        )}

        {activeTab === "notifications" && (
          <NotificationsTab />
        )}

        {activeTab === "preferences" && (
          <PreferencesTab />
        )}

        {activeTab === "audit" && (
          <ActivityAuditTab
            profile={profile}
            onLogout={onLogout}
          />
        )}
      </div>

      {/* Modals */}
      <ChangePasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSuccess={(msg) => {
          showBanner(msg);
          reloadProfile();
        }}
      />

      <TwoFactorModal
        isOpen={twoFactorModalOpen}
        isCurrentlyEnabled={!!profile?.twoFactorEnabled}
        onClose={() => {
          setTwoFactorModalOpen(false);
          reloadProfile();
        }}
        onSuccess={(msg) => {
          showBanner(msg);
          reloadProfile();
        }}
      />

      <AvatarUploadModal
        isOpen={avatarModalOpen}
        currentAvatarUrl={profile?.avatarUrl}
        onClose={() => setAvatarModalOpen(false)}
        onUploadSuccess={(updated) => {
          setProfile(updated);
          showBanner("Profile photo uploaded successfully to cloud!");
        }}
        onRemoveSuccess={(updated) => {
          setProfile(updated);
          showBanner("Profile photo removed.");
        }}
      />
    </div>
  );
}
