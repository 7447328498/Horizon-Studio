import React, { useState } from "react";
import { api } from "../../../api.js";

const DESIGNATION_OPTIONS = [
  "Super Administrator",
  "Real Estate Director",
  "Property Manager",
  "Sales Manager",
  "Project Manager",
  "Site Manager",
  "Marketing Manager",
  "CRM Manager",
  "Finance Manager",
  "Customer Relationship Manager",
];

const DEPARTMENT_OPTIONS = [
  "Executive Management",
  "Project Management & PMC",
  "Sales & Marketing",
  "Client Relations & CRM",
  "Legal & RERA Compliance",
  "Finance & Accounts",
  "Architecture & Design",
];

export default function PersonalInfoTab({ profile, onProfileUpdated }) {
  const getInitial = (p) => ({
    firstName: p?.firstName || "",
    lastName: p?.lastName || "",
    displayName: p?.displayName || "",
    email: p?.email || "",
    phone: p?.phone || "",
    alternatePhone: p?.alternatePhone || "",
    designation: p?.designation || "Super Administrator",
    department: p?.department || "Executive Management",
    bio: p?.bio || "",
    dateOfBirth: p?.dateOfBirth || "",
    gender: p?.gender || "Male",
    city: p?.city || "Pune",
    state: p?.state || "Maharashtra",
    country: p?.country || "India",
    officeAddress: p?.officeAddress || "Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048",
    website: p?.website || "https://horizonstudio-pune.com",
    linkedinUrl: p?.linkedinUrl || "",
    preferredLanguage: p?.preferredLanguage || "en",
    timeZone: p?.timeZone || "Asia/Kolkata",
  });

  const [formData, setFormData] = useState(() => getInitial(profile));
  const [initialData, setInitialData] = useState(() => getInitial(profile));
  const [prevProfile, setPrevProfile] = useState(profile);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  if (profile !== prevProfile) {
    setPrevProfile(profile);
    const data = getInitial(profile);
    setFormData(data);
    setInitialData(data);
    setIsDirty(false);
  }

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    const next = { ...formData, [field]: val };
    setFormData(next);
    setIsDirty(JSON.stringify(next) !== JSON.stringify(initialData));
    setSuccessMsg("");
    setErrorMsg("");
  };

  const handleReset = () => {
    setFormData(initialData);
    setIsDirty(false);
    setSuccessMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    // Validation
    if (!formData.email) {
      setErrorMsg("Email address is required.");
      return;
    }

    setLoading(true);
    try {
      const updated = await api.updateProfile(formData);
      onProfileUpdated?.(updated);
      setInitialData(formData);
      setIsDirty(false);
      setSuccessMsg("Personal information and real estate profile saved successfully!");
      setTimeout(() => setSuccessMsg(""), 5000);
    } catch (err) {
      setErrorMsg(err.message || "Failed to update profile information.");
    } finally {
      setLoading(false);
    }
  };

  // Computed full name
  const fullName = `${formData.firstName} ${formData.lastName}`.trim();

  return (
    <div className="profile-tab-pane">
      <div className="pane-header">
        <div>
          <h3>Personal & Professional Details</h3>
          <p>Manage your identity, designation, real estate department, and contact information</p>
        </div>
        {isDirty && (
          <span className="unsaved-badge">● You have unsaved changes</span>
        )}
      </div>

      {successMsg && <div className="profile-alert profile-alert-success">{successMsg}</div>}
      {errorMsg && <div className="profile-alert profile-alert-danger">{errorMsg}</div>}

      <form onSubmit={handleSubmit} className="profile-form">
        <div className="profile-form-grid">
          {/* First Name */}
          <div className="profile-form-group">
            <label>First Name</label>
            <input
              type="text"
              className="profile-input"
              placeholder="e.g. Rahul"
              value={formData.firstName}
              onChange={handleChange("firstName")}
            />
          </div>

          {/* Last Name */}
          <div className="profile-form-group">
            <label>Last Name</label>
            <input
              type="text"
              className="profile-input"
              placeholder="e.g. Sharma"
              value={formData.lastName}
              onChange={handleChange("lastName")}
            />
          </div>

          {/* Computed Full Name */}
          <div className="profile-form-group">
            <label>Full Name (Computed)</label>
            <input
              type="text"
              className="profile-input profile-input-readonly"
              value={fullName || "—"}
              readOnly
            />
          </div>

          {/* Display Name */}
          <div className="profile-form-group">
            <label>Display Name *</label>
            <input
              type="text"
              className="profile-input"
              placeholder="Name shown across admin interface"
              value={formData.displayName}
              onChange={handleChange("displayName")}
              required
            />
          </div>

          {/* Email Address */}
          <div className="profile-form-group">
            <label>
              Email Address *{" "}
              {profile?.emailVerified && <span className="verified-pill">✓ Verified</span>}
            </label>
            <input
              type="email"
              className="profile-input"
              placeholder="admin@horizonstudio-pune.com"
              value={formData.email}
              onChange={handleChange("email")}
              required
            />
            <small className="field-hint">Primary email for system alerts and login notifications.</small>
          </div>

          {/* Phone Number */}
          <div className="profile-form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              className="profile-input"
              placeholder="+91 8010790030"
              value={formData.phone}
              onChange={handleChange("phone")}
            />
          </div>

          {/* Alternate Phone */}
          <div className="profile-form-group">
            <label>Alternate Phone</label>
            <input
              type="tel"
              className="profile-input"
              placeholder="+91 9876543210"
              value={formData.alternatePhone}
              onChange={handleChange("alternatePhone")}
            />
          </div>

          {/* Designation */}
          <div className="profile-form-group">
            <label>Real Estate Designation *</label>
            <select
              className="profile-select"
              value={formData.designation}
              onChange={handleChange("designation")}
              required
            >
              {DESIGNATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Department */}
          <div className="profile-form-group">
            <label>Department *</label>
            <select
              className="profile-select"
              value={formData.department}
              onChange={handleChange("department")}
              required
            >
              {DEPARTMENT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Date of Birth */}
          <div className="profile-form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              className="profile-input"
              value={formData.dateOfBirth}
              onChange={handleChange("dateOfBirth")}
            />
          </div>

          {/* Gender */}
          <div className="profile-form-group">
            <label>Gender</label>
            <select
              className="profile-select"
              value={formData.gender}
              onChange={handleChange("gender")}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other / Prefer not to say</option>
            </select>
          </div>

          {/* City */}
          <div className="profile-form-group">
            <label>City</label>
            <input
              type="text"
              className="profile-input"
              placeholder="Pune"
              value={formData.city}
              onChange={handleChange("city")}
            />
          </div>

          {/* State */}
          <div className="profile-form-group">
            <label>State</label>
            <input
              type="text"
              className="profile-input"
              placeholder="Maharashtra"
              value={formData.state}
              onChange={handleChange("state")}
            />
          </div>

          {/* Country */}
          <div className="profile-form-group">
            <label>Country</label>
            <input
              type="text"
              className="profile-input"
              placeholder="India"
              value={formData.country}
              onChange={handleChange("country")}
            />
          </div>

          {/* Preferred Language */}
          <div className="profile-form-group">
            <label>Preferred Language</label>
            <select
              className="profile-select"
              value={formData.preferredLanguage}
              onChange={handleChange("preferredLanguage")}
            >
              <option value="en">English (India)</option>
              <option value="mr">Marathi (मराठी)</option>
              <option value="hi">Hindi (हिन्दी)</option>
            </select>
          </div>

          {/* Time Zone */}
          <div className="profile-form-group">
            <label>Time Zone</label>
            <select
              className="profile-select"
              value={formData.timeZone}
              onChange={handleChange("timeZone")}
            >
              <option value="Asia/Kolkata">Asia/Kolkata (IST +05:30)</option>
              <option value="UTC">UTC (+00:00)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST +04:00)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="America/New_York">America/New_York (EST)</option>
            </select>
          </div>

          {/* Website */}
          <div className="profile-form-group">
            <label>Personal / Professional Website</label>
            <input
              type="url"
              className="profile-input"
              placeholder="https://horizonstudio-pune.com"
              value={formData.website}
              onChange={handleChange("website")}
            />
          </div>

          {/* LinkedIn Profile */}
          <div className="profile-form-group">
            <label>LinkedIn Profile URL</label>
            <input
              type="url"
              className="profile-input"
              placeholder="https://linkedin.com/in/your-profile"
              value={formData.linkedinUrl}
              onChange={handleChange("linkedinUrl")}
            />
          </div>
        </div>

        {/* Office Address (Full width) */}
        <div className="profile-form-group profile-form-group-full">
          <label>Office Address</label>
          <input
            type="text"
            className="profile-input"
            placeholder="Complete office address"
            value={formData.officeAddress}
            onChange={handleChange("officeAddress")}
          />
        </div>

        {/* Bio (Full width) */}
        <div className="profile-form-group profile-form-group-full">
          <label>Professional Real Estate Bio</label>
          <textarea
            className="profile-textarea"
            rows={4}
            placeholder="Brief overview of your experience in real estate development, PMC consulting, and architecture..."
            value={formData.bio}
            onChange={handleChange("bio")}
          />
          <small className="field-hint">Max 2,000 characters. Summarizes your professional portfolio.</small>
        </div>

        {/* Action buttons */}
        <div className="profile-form-actions">
          <button
            type="button"
            className="btn-reset"
            onClick={handleReset}
            disabled={!isDirty || loading}
          >
            Reset Form
          </button>
          <button
            type="submit"
            className="btn-save"
            disabled={!isDirty || loading}
          >
            {loading ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
