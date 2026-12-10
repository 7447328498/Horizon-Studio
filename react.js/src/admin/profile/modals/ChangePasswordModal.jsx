import { useState } from "react";
import { api } from "../../../api.js";

export default function ChangePasswordModal({ isOpen, onClose, onSuccess }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  // Password requirements calculation
  const hasMinLen = newPassword.length >= 8;
  const hasUpper = /[A-Z]/.test(newPassword);
  const hasLower = /[a-z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[^A-Za-z0-9]/.test(newPassword);
  const matches = newPassword && newPassword === confirmPassword;

  const score = [hasMinLen, hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  const strengthLabel = score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong";
  const strengthColor = score <= 2 ? "#EF4444" : score <= 4 ? "#F59E0B" : "#10B981";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!currentPassword) {
      setError("Please enter your current password.");
      return;
    }
    if (!hasMinLen) {
      setError("New password must be at least 8 characters long.");
      return;
    }
    if (!matches) {
      setError("New password and confirmation password do not match.");
      return;
    }

    setLoading(true);
    try {
      await api.changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      onSuccess?.("Password updated successfully! Please use your new password next time you sign in.");
      onClose();
    } catch (err) {
      setError(err.message || "Failed to change password. Please check your current password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-modal-overlay">
      <div className="profile-modal-card">
        <div className="profile-modal-header">
          <div className="profile-modal-title">
            <span className="profile-modal-icon">🔐</span>
            <div>
              <h3>Change Admin Password</h3>
              <p>Enhance the security of your Horizon Studio administrator account</p>
            </div>
          </div>
          <button type="button" className="profile-modal-close" onClick={onClose} disabled={loading}>
            ✕
          </button>
        </div>

        {error && <div className="profile-alert profile-alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="profile-form-group">
            <label>Current Password *</label>
            <div className="password-input-wrapper">
              <input
                type={showPass ? "text" : "password"}
                className="profile-input"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="profile-form-group">
            <label>New Password *</label>
            <input
              type={showPass ? "text" : "password"}
              className="profile-input"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            {newPassword && (
              <div className="password-strength-bar-wrap">
                <div className="password-strength-info">
                  <span>Strength: <strong style={{ color: strengthColor }}>{strengthLabel}</strong></span>
                  <span>{score}/5 checks</span>
                </div>
                <div className="password-strength-track">
                  <div
                    className="password-strength-fill"
                    style={{ width: `${(score / 5) * 100}%`, backgroundColor: strengthColor }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="profile-form-group">
            <label>Confirm New Password *</label>
            <input
              type={showPass ? "text" : "password"}
              className="profile-input"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            {confirmPassword && (
              <span className={`pass-match-indicator ${matches ? "matched" : "mismatched"}`}>
                {matches ? "✓ Passwords match" : "✕ Passwords do not match"}
              </span>
            )}
          </div>

          <div className="password-rules-box">
            <p className="rules-heading">Password Security Requirements:</p>
            <ul>
              <li className={hasMinLen ? "rule-pass" : ""}>At least 8 characters long</li>
              <li className={hasUpper ? "rule-pass" : ""}>At least one uppercase letter (A-Z)</li>
              <li className={hasLower ? "rule-pass" : ""}>At least one lowercase letter (a-z)</li>
              <li className={hasNumber ? "rule-pass" : ""}>At least one numerical digit (0-9)</li>
              <li className={hasSpecial ? "rule-pass" : ""}>At least one special character (!@#$%^&*)</li>
            </ul>
          </div>

          <div className="profile-modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-save" disabled={loading || !hasMinLen || !matches}>
              {loading ? "Updating Password..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
