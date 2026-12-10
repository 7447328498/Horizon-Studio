import React, { useState } from "react";
import { api } from "../../../api.js";

export default function CompanyInfoTab({ profile, onProfileUpdated }) {
  const getInitial = (p) => ({
    companyName: p?.companyName || "Horizon Studio",
    companyEmail: p?.companyEmail || "horizonstudio369@gmail.com",
    companyPhone: p?.companyPhone || "8010790030",
    companyWebsite: p?.companyWebsite || "https://horizonstudio-pune.com",
    reraNumber: p?.reraNumber || "P52100028471",
    gstNumber: p?.gstNumber || "27AAACH1234F1Z5",
    companyRegistrationNumber: p?.companyRegistrationNumber || "MH-PUN-2018-09823",
    companyDescription: p?.companyDescription || "Pune's premier project management consultancy delivering turnkey excellence across residential, commercial, and industrial developments.",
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

    setLoading(true);
    try {
      const updated = await api.updateCompany(formData);
      onProfileUpdated?.(updated);
      setInitialData(formData);
      setIsDirty(false);
      setSuccessMsg("Company & Real Estate RERA credentials updated successfully!");
      setTimeout(() => setSuccessMsg(""), 5000);
    } catch (err) {
      setErrorMsg(err.message || "Failed to update company information.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-tab-pane">
      <div className="pane-header">
        <div>
          <h3>Real Estate Corporate & Compliance Information</h3>
          <p>MahaRERA registration details, GST credentials, corporate head office, and statutory identifiers</p>
        </div>
        {isDirty && (
          <span className="unsaved-badge">● Unsaved company changes</span>
        )}
      </div>

      {successMsg && <div className="profile-alert profile-alert-success">{successMsg}</div>}
      {errorMsg && <div className="profile-alert profile-alert-danger">{errorMsg}</div>}

      <form onSubmit={handleSubmit} className="profile-form">
        <div className="profile-form-grid">
          {/* Company Name */}
          <div className="profile-form-group">
            <label>Legal Firm Name *</label>
            <input
              type="text"
              className="profile-input"
              value={formData.companyName}
              onChange={handleChange("companyName")}
              required
            />
          </div>

          {/* RERA Number */}
          <div className="profile-form-group">
            <label>
              MahaRERA Registration Number *{" "}
              <span className="verified-pill">✓ MahaRERA Active</span>
            </label>
            <input
              type="text"
              className="profile-input"
              placeholder="e.g. P52100028471"
              value={formData.reraNumber}
              onChange={handleChange("reraNumber")}
              required
            />
            <small className="field-hint">Maharashtra Real Estate Regulatory Authority statutory project license.</small>
          </div>

          {/* GST Number */}
          <div className="profile-form-group">
            <label>GST Identification Number (GSTIN)</label>
            <input
              type="text"
              className="profile-input"
              placeholder="27AAACH1234F1Z5"
              value={formData.gstNumber}
              onChange={handleChange("gstNumber")}
            />
          </div>

          {/* Registration Number */}
          <div className="profile-form-group">
            <label>Company / Firm Registration No.</label>
            <input
              type="text"
              className="profile-input"
              placeholder="MH-PUN-2018-09823"
              value={formData.companyRegistrationNumber}
              onChange={handleChange("companyRegistrationNumber")}
            />
          </div>

          {/* Company Email */}
          <div className="profile-form-group">
            <label>Corporate Inquiries Email</label>
            <input
              type="email"
              className="profile-input"
              value={formData.companyEmail}
              onChange={handleChange("companyEmail")}
            />
          </div>

          {/* Company Phone */}
          <div className="profile-form-group">
            <label>Corporate Direct Line</label>
            <input
              type="tel"
              className="profile-input"
              value={formData.companyPhone}
              onChange={handleChange("companyPhone")}
            />
          </div>

          {/* Company Website */}
          <div className="profile-form-group profile-form-group-full">
            <label>Corporate Website</label>
            <input
              type="url"
              className="profile-input"
              value={formData.companyWebsite}
              onChange={handleChange("companyWebsite")}
            />
          </div>

          {/* Description */}
          <div className="profile-form-group profile-form-group-full">
            <label>Firm Overview & Project Capabilities</label>
            <textarea
              className="profile-textarea"
              rows={4}
              value={formData.companyDescription}
              onChange={handleChange("companyDescription")}
            />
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
            {loading ? "Saving Company Details..." : "Save Company Information"}
          </button>
        </div>
      </form>
    </div>
  );
}
