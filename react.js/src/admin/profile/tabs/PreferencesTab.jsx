import React, { useState, useEffect } from "react";
import { api } from "../../../api.js";

export default function PreferencesTab() {
  const [prefs, setPrefs] = useState({
    theme: "SYSTEM",
    language: "en",
    timeZone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "12h",
    currency: "INR",
    dashboardLandingPage: "dashboard",
    sidebarCollapsed: false,
    tablePageSize: 10,
    notificationSound: true,
    defaultPropertyListingView: "grid",
    defaultPropertyFilter: "ALL",
    defaultCrmView: "list",
    defaultProjectView: "grid",
    preferredPropertyType: "ALL",
    defaultLeadPipelineStage: "ALL",
  });

  const [initialPrefs, setInitialPrefs] = useState({});
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function fetchPreferences() {
      try {
        const data = await api.getPreferences();
        if (!ignore && data) {
          setPrefs(data);
          setInitialPrefs(data);
        }
      } catch (err) {
        console.warn("Could not load preferences", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchPreferences();
    return () => { ignore = true; };
  }, []);

  const handleChange = (field) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    const next = { ...prefs, [field]: val };
    setPrefs(next);
    setIsDirty(JSON.stringify(next) !== JSON.stringify(initialPrefs));
    setSuccessMsg("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
    try {
      const updated = await api.updatePreferences(prefs);
      setPrefs(updated);
      setInitialPrefs(updated);
      setIsDirty(false);
      setSuccessMsg("Personalization & real estate display preferences saved!");
      setTimeout(() => setSuccessMsg(""), 5000);
    } catch (err) {
      setErrorMsg(err.message || "Failed to update preferences.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrefs(initialPrefs);
    setIsDirty(false);
    setSuccessMsg("");
  };

  return (
    <div className="profile-tab-pane">
      <div className="pane-header">
        <div>
          <h3>Preferences & Real Estate Personalization</h3>
          <p>Customize your admin dashboard layout, localization, default real estate filters, and workspace UI</p>
        </div>
        {isDirty && <span className="unsaved-badge">● Unsaved workspace changes</span>}
      </div>

      {successMsg && <div className="profile-alert profile-alert-success">{successMsg}</div>}
      {errorMsg && <div className="profile-alert profile-alert-danger">{errorMsg}</div>}

      <form onSubmit={handleSave} className="profile-form">
        {/* Section 1: Visual Theme & Appearance */}
        <div className="pref-group-box">
          <h4>🎨 Appearance & Theme</h4>
          <div className="theme-selector-grid">
            {[
              { id: "LIGHT", label: "Light Theme", desc: "Clean crisp slate background" },
              { id: "DARK", label: "Dark Theme", desc: "Deep dark canvas with soft teal accents" },
              { id: "SYSTEM", label: "System Default", desc: "Follow OS day/night mode" },
            ].map((th) => (
              <label
                key={th.id}
                className={`theme-card-option ${prefs.theme === th.id ? "selected" : ""}`}
              >
                <input
                  type="radio"
                  name="theme"
                  value={th.id}
                  checked={prefs.theme === th.id}
                  onChange={handleChange("theme")}
                />
                <div className="theme-card-content">
                  <strong>{th.label}</strong>
                  <p>{th.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Section 2: Regional & Financial Formatting */}
        <div className="pref-group-box">
          <h4>🌍 Localization & Financial Formatting</h4>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label>Currency Format</label>
              <select
                className="profile-select"
                value={prefs.currency}
                onChange={handleChange("currency")}
              >
                <option value="INR">Indian Rupee (₹ INR)</option>
                <option value="USD">US Dollar ($ USD)</option>
                <option value="AED">UAE Dirham (AED)</option>
                <option value="EUR">Euro (€ EUR)</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Date Format</label>
              <select
                className="profile-select"
                value={prefs.dateFormat}
                onChange={handleChange("dateFormat")}
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY (Indian Standard)</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD (ISO Format)</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY (US Format)</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Time Format</label>
              <select
                className="profile-select"
                value={prefs.timeFormat}
                onChange={handleChange("timeFormat")}
              >
                <option value="12h">12-Hour (02:30 PM)</option>
                <option value="24h">24-Hour (14:30)</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Table Page Size</label>
              <select
                className="profile-select"
                value={prefs.tablePageSize}
                onChange={handleChange("tablePageSize")}
              >
                <option value={10}>10 records per page</option>
                <option value={20}>20 records per page</option>
                <option value={50}>50 records per page</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Real Estate Defaults */}
        <div className="pref-group-box">
          <h4>🏢 Real Estate & CRM Default Views</h4>
          <div className="profile-form-grid">
            <div className="profile-form-group">
              <label>Default Property Listing Layout</label>
              <select
                className="profile-select"
                value={prefs.defaultPropertyListingView}
                onChange={handleChange("defaultPropertyListingView")}
              >
                <option value="grid">Grid Card View</option>
                <option value="list">Detailed Table List</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Default Inventory Filter</label>
              <select
                className="profile-select"
                value={prefs.defaultPropertyFilter}
                onChange={handleChange("defaultPropertyFilter")}
              >
                <option value="ALL">All Properties</option>
                <option value="AVAILABLE">Available Only</option>
                <option value="SOLD">Sold / Under Agreement</option>
                <option value="UPCOMING">Upcoming Launches</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Preferred Property Category Focus</label>
              <select
                className="profile-select"
                value={prefs.preferredPropertyType}
                onChange={handleChange("preferredPropertyType")}
              >
                <option value="ALL">All Categories (Turnkey)</option>
                <option value="RESIDENTIAL">Residential (Villas & Apartments)</option>
                <option value="COMMERCIAL">Commercial Offices & IT Parks</option>
                <option value="INDUSTRIAL">Industrial & Warehousing</option>
              </select>
            </div>

            <div className="profile-form-group">
              <label>Default Project Management View</label>
              <select
                className="profile-select"
                value={prefs.defaultProjectView}
                onChange={handleChange("defaultProjectView")}
              >
                <option value="grid">Project Cards</option>
                <option value="table">Construction Milestones Table</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 4: Workspace Behavior */}
        <div className="pref-group-box">
          <h4>⚙️ Dashboard Behavior</h4>
          <div className="checkbox-toggle-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={prefs.notificationSound}
                onChange={handleChange("notificationSound")}
              />
              <span>Play subtle audio chime when new lead inquiry arrives</span>
            </label>
          </div>
        </div>

        <div className="profile-form-actions">
          <button
            type="button"
            className="btn-reset"
            onClick={handleReset}
            disabled={!isDirty || loading}
          >
            Reset
          </button>
          <button
            type="submit"
            className="btn-save"
            disabled={!isDirty || loading}
          >
            {loading ? "Saving Preferences..." : "Save Workspace Preferences"}
          </button>
        </div>
      </form>
    </div>
  );
}
