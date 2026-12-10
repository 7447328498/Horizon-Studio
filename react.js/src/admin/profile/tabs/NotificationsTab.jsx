import React, { useState, useEffect } from "react";
import { api } from "../../../api.js";

export default function NotificationsTab() {
  const [prefs, setPrefs] = useState({
    propCreatedEmail: true,
    propCreatedInApp: true,
    propUpdatedEmail: false,
    propUpdatedInApp: true,
    propStatusChangedEmail: true,
    propStatusChangedInApp: true,
    propInquiryReceivedEmail: true,
    propInquiryReceivedInApp: true,
    propViewingRequestEmail: true,
    propViewingRequestInApp: true,

    projNewEmail: true,
    projNewInApp: true,
    projUpdateEmail: false,
    projUpdateInApp: true,
    projMilestoneEmail: true,
    projMilestoneInApp: true,
    projDelayEmail: true,
    projDelayInApp: true,

    leadNewEmail: true,
    leadNewInApp: true,
    leadAssignedEmail: true,
    leadAssignedInApp: true,
    leadStatusChangedEmail: false,
    leadStatusChangedInApp: true,
    leadFollowupReminderEmail: true,
    leadFollowupReminderInApp: true,

    clientNewEmail: true,
    clientNewInApp: true,
    clientAppointmentEmail: true,
    clientAppointmentInApp: true,
    clientDocUploadedEmail: true,
    clientDocUploadedInApp: true,

    marketingTestimonialEmail: true,
    marketingTestimonialInApp: true,
    marketingContactFormEmail: true,
    marketingContactFormInApp: true,

    secNewLoginEmail: true,
    secNewLoginInApp: true,
    secPasswordChangedEmail: true,
    secPasswordChangedInApp: true,
    sec2FAChangedEmail: true,
    sec2FAChangedInApp: true,
    secSessionRevokedEmail: true,
    secSessionRevokedInApp: true,
    secSuspiciousLoginEmail: true,
    secSuspiciousLoginInApp: true,
  });

  const [initialPrefs, setInitialPrefs] = useState({});
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function fetchNotificationPreferences() {
      try {
        const data = await api.getNotificationPreferences();
        if (!ignore && data) {
          setPrefs(data);
          setInitialPrefs(data);
        }
      } catch (err) {
        console.warn("Could not load notification preferences", err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    fetchNotificationPreferences();
    return () => { ignore = true; };
  }, []);

  const handleToggle = (key) => {
    // Prevent disabling critical security notifications via email
    if (key.startsWith("sec") && key.endsWith("Email")) {
      setErrorMsg("Critical security notifications via email are required by Horizon Studio Enterprise Security Policy.");
      setTimeout(() => setErrorMsg(""), 4000);
      return;
    }

    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    setIsDirty(JSON.stringify(next) !== JSON.stringify(initialPrefs));
    setSuccessMsg("");
  };

  const handleSave = async () => {
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");
    try {
      const updated = await api.updateNotificationPreferences(prefs);
      setPrefs(updated);
      setInitialPrefs(updated);
      setIsDirty(false);
      setSuccessMsg("Real Estate Notification preferences saved successfully!");
      setTimeout(() => setSuccessMsg(""), 5000);
    } catch (err) {
      setErrorMsg(err.message || "Failed to update notification preferences.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrefs(initialPrefs);
    setIsDirty(false);
    setSuccessMsg("");
  };

  const sections = [
    {
      title: "🏢 Property Notifications",
      description: "Alerts for new inventory, status updates, and customer property inquiries",
      items: [
        { label: "New property listing added", emailKey: "propCreatedEmail", inAppKey: "propCreatedInApp" },
        { label: "Property details modified", emailKey: "propUpdatedEmail", inAppKey: "propUpdatedInApp" },
        { label: "Property availability status changed (Available/Sold/Booked)", emailKey: "propStatusChangedEmail", inAppKey: "propStatusChangedInApp" },
        { label: "Direct inquiry or booking interest received", emailKey: "propInquiryReceivedEmail", inAppKey: "propInquiryReceivedInApp" },
        { label: "On-site viewing appointment request", emailKey: "propViewingRequestEmail", inAppKey: "propViewingRequestInApp" },
      ],
    },
    {
      title: "🏗️ Project & Construction Notifications",
      description: "PMC project milestones, site updates, completion, and delay tracking",
      items: [
        { label: "New project created or launched", emailKey: "projNewEmail", inAppKey: "projNewInApp" },
        { label: "Project status and specifications update", emailKey: "projUpdateEmail", inAppKey: "projUpdateInApp" },
        { label: "Construction milestone reached (Foundation/Slab/Finishing)", emailKey: "projMilestoneEmail", inAppKey: "projMilestoneInApp" },
        { label: "Site schedule delay or critical notice", emailKey: "projDelayEmail", inAppKey: "projDelayInApp" },
      ],
    },
    {
      title: "📬 Lead & CRM Notifications",
      description: "Real estate buyer lead capture, assignment, follow-ups, and pipeline changes",
      items: [
        { label: "New customer lead captured from website", emailKey: "leadNewEmail", inAppKey: "leadNewInApp" },
        { label: "Lead assigned to sales executive", emailKey: "leadAssignedEmail", inAppKey: "leadAssignedInApp" },
        { label: "Lead qualification status changed", emailKey: "leadStatusChangedEmail", inAppKey: "leadStatusChangedInApp" },
        { label: "Scheduled client follow-up reminder", emailKey: "leadFollowupReminderEmail", inAppKey: "leadFollowupReminderInApp" },
      ],
    },
    {
      title: "👥 Client & Appointments Notifications",
      description: "Client registration, site visit schedules, and KYC document uploads",
      items: [
        { label: "New client registered in database", emailKey: "clientNewEmail", inAppKey: "clientNewInApp" },
        { label: "Site meeting or consultation appointment scheduled", emailKey: "clientAppointmentEmail", inAppKey: "clientAppointmentInApp" },
        { label: "Client KYC or agreement document uploaded", emailKey: "clientDocUploadedEmail", inAppKey: "clientDocUploadedInApp" },
      ],
    },
    {
      title: "📢 Marketing & Website Notifications",
      description: "Client reviews, testimonials, and general inquiries",
      items: [
        { label: "New client testimonial submitted", emailKey: "marketingTestimonialEmail", inAppKey: "marketingTestimonialInApp" },
        { label: "General contact form inquiry submission", emailKey: "marketingContactFormEmail", inAppKey: "marketingContactFormInApp" },
      ],
    },
    {
      title: "🛡️ Security & Account Alerts (Mandatory)",
      description: "Authentication events, session revocations, and suspicious attempts",
      items: [
        { label: "New device login detected", emailKey: "secNewLoginEmail", inAppKey: "secNewLoginInApp", lockedEmail: true },
        { label: "Password changed", emailKey: "secPasswordChangedEmail", inAppKey: "secPasswordChangedInApp", lockedEmail: true },
        { label: "Two-Factor Authentication modified", emailKey: "sec2FAChangedEmail", inAppKey: "sec2FAChangedInApp", lockedEmail: true },
        { label: "Active session revoked remotely", emailKey: "secSessionRevokedEmail", inAppKey: "secSessionRevokedInApp", lockedEmail: true },
        { label: "Failed or suspicious login attempts", emailKey: "secSuspiciousLoginEmail", inAppKey: "secSuspiciousLoginInApp", lockedEmail: true },
      ],
    },
  ];

  return (
    <div className="profile-tab-pane">
      <div className="pane-header">
        <div>
          <h3>Notification Channels & Delivery Preferences</h3>
          <p>Configure which real estate and security events trigger Email and In-App push alerts</p>
        </div>
        {isDirty && <span className="unsaved-badge">● Unsaved notification preferences</span>}
      </div>

      {successMsg && <div className="profile-alert profile-alert-success">{successMsg}</div>}
      {errorMsg && <div className="profile-alert profile-alert-danger">{errorMsg}</div>}

      <div className="notifications-container">
        {sections.map((sec, idx) => (
          <div key={idx} className="notif-category-box">
            <div className="notif-cat-header">
              <div>
                <h4>{sec.title}</h4>
                <p>{sec.description}</p>
              </div>
              <div className="notif-channel-labels">
                <span>Email</span>
                <span>In-App</span>
              </div>
            </div>

            <div className="notif-items-list">
              {sec.items.map((item, itemIdx) => (
                <div key={itemIdx} className="notif-row">
                  <div className="notif-row-label">
                    <span>{item.label}</span>
                    {item.lockedEmail && (
                      <small className="mandatory-tag">Policy Required</small>
                    )}
                  </div>
                  <div className="notif-row-toggles">
                    {/* Email toggle */}
                    <label className={`toggle-switch ${item.lockedEmail ? "locked" : ""}`}>
                      <input
                        type="checkbox"
                        checked={!!prefs[item.emailKey]}
                        onChange={() => handleToggle(item.emailKey)}
                        disabled={item.lockedEmail}
                      />
                      <span className="toggle-slider" />
                    </label>

                    {/* In-App toggle */}
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={!!prefs[item.inAppKey]}
                        onChange={() => handleToggle(item.inAppKey)}
                      />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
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
          type="button"
          className="btn-save"
          onClick={handleSave}
          disabled={!isDirty || loading}
        >
          {loading ? "Saving Preferences..." : "Save Notification Preferences"}
        </button>
      </div>
    </div>
  );
}
