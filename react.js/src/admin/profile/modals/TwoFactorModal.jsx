import { useState, useEffect } from "react";
import { api } from "../../../api.js";

export default function TwoFactorModal({ isOpen, isCurrentlyEnabled, onClose, onSuccess }) {
  const [step, setStep] = useState(isCurrentlyEnabled ? "disable_confirm" : "setup");
  const [setupData, setSetupData] = useState(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(!isCurrentlyEnabled);
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedCodes, setCopiedCodes] = useState(false);

  useEffect(() => {
    if (!isOpen || isCurrentlyEnabled) return;
    let ignore = false;
    async function init() {
      try {
        const res = await api.setup2FA();
        if (!ignore) setSetupData(res);
      } catch (err) {
        if (!ignore) setError(err.message || "Could not initiate 2FA setup");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    init();
    return () => { ignore = true; };
  }, [isOpen, isCurrentlyEnabled]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!code || code.trim().length !== 6) {
      setError("Please enter a valid 6-digit verification code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.verify2FA(code.trim());
      setStep("recovery");
      onSuccess?.("Two-Factor Authentication has been successfully activated!");
    } catch (err) {
      setError(err.message || "Invalid OTP code. Please check your authenticator app.");
    } finally {
      setLoading(false);
    }
  };

  const handleDisable = async (e) => {
    e.preventDefault();
    if (!code) {
      setError("Please enter current authenticator OTP or recovery code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.disable2FA(code.trim());
      onSuccess?.("Two-Factor Authentication has been deactivated.");
      onClose();
    } catch (err) {
      setError(err.message || "Invalid OTP code or recovery code.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySecret = () => {
    if (setupData?.secretKey) {
      navigator.clipboard.writeText(setupData.secretKey);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    }
  };

  const handleCopyRecovery = () => {
    if (setupData?.recoveryCodes) {
      navigator.clipboard.writeText(setupData.recoveryCodes.join("\n"));
      setCopiedCodes(true);
      setTimeout(() => setCopiedCodes(false), 2000);
    }
  };

  if (!isOpen) return null;

  // Use reliable QR code rendering via Google Charts / api.qrserver.com
  const qrImageSrc = setupData?.qrCodeUri
    ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(setupData.qrCodeUri)}`
    : "";

  return (
    <div className="profile-modal-overlay">
      <div className="profile-modal-card two-factor-modal">
        <div className="profile-modal-header">
          <div className="profile-modal-title">
            <span className="profile-modal-icon">🛡️</span>
            <div>
              <h3>{isCurrentlyEnabled ? "Manage Two-Factor Authentication" : "Set Up Two-Factor Authentication (2FA)"}</h3>
              <p>RFC 6238 TOTP Authenticator (Google Authenticator, Microsoft Authenticator, Authy)</p>
            </div>
          </div>
          <button type="button" className="profile-modal-close" onClick={onClose} disabled={loading}>
            ✕
          </button>
        </div>

        {error && <div className="profile-alert profile-alert-danger">{error}</div>}

        {step === "setup" && (
          <div className="two-factor-setup-content">
            {loading && !setupData ? (
              <div className="profile-loading-inline">Generating secure TOTP key...</div>
            ) : (
              <>
                <div className="two-factor-steps-list">
                  <div className="step-item">
                    <span className="step-num">1</span>
                    <div className="step-desc">
                      <strong>Scan QR Code in your Authenticator app</strong>
                      <p>Open Google Authenticator, 1Password, or Microsoft Authenticator and scan:</p>
                      {qrImageSrc && (
                        <div className="qr-code-display-wrap">
                          <img src={qrImageSrc} alt="2FA QR Code" className="qr-code-img" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="step-item">
                    <span className="step-num">2</span>
                    <div className="step-desc">
                      <strong>Or enter key manually</strong>
                      <div className="secret-key-display">
                        <code>{setupData?.secretKey || "..."}</code>
                        <button type="button" className="btn-copy-code" onClick={handleCopySecret}>
                          {copiedKey ? "Copied!" : "Copy Key"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="step-item">
                    <span className="step-num">3</span>
                    <div className="step-desc">
                      <strong>Enter the 6-digit code shown in your app</strong>
                      <form onSubmit={handleVerify} className="otp-verify-inline">
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={6}
                          placeholder="000000"
                          className="profile-input otp-input"
                          value={code}
                          onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ""))}
                          autoFocus
                          required
                        />
                        <button type="submit" className="btn-save" disabled={loading || code.length !== 6}>
                          {loading ? "Verifying..." : "Verify & Activate"}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {step === "recovery" && (
          <div className="two-factor-recovery-content">
            <div className="recovery-success-badge">✓ 2FA Activated Successfully</div>
            <h4>Emergency Backup Recovery Codes</h4>
            <p>Save these single-use recovery codes in a safe place. If you ever lose access to your authenticator device, you can use these to sign in.</p>
            <div className="recovery-codes-grid">
              {setupData?.recoveryCodes?.map((rc, idx) => (
                <div key={idx} className="recovery-code-chip">
                  <code>{rc}</code>
                </div>
              ))}
            </div>
            <div className="recovery-actions">
              <button type="button" className="btn-secondary" onClick={handleCopyRecovery}>
                {copiedCodes ? "Copied All Codes!" : "Copy All Codes"}
              </button>
              <button type="button" className="btn-save" onClick={onClose}>
                I Have Saved My Codes
              </button>
            </div>
          </div>
        )}

        {step === "disable_confirm" && (
          <div className="two-factor-disable-content">
            <p className="disable-warning-text">
              Disabling Two-Factor Authentication makes your administrator account less secure. You will only require your username and password to log in.
            </p>
            <form onSubmit={handleDisable}>
              <div className="profile-form-group">
                <label>Enter 6-Digit Authenticator OTP or Recovery Code to Confirm:</label>
                <input
                  type="text"
                  className="profile-input"
                  placeholder="e.g. 123456 or ABCD-1234"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <div className="profile-modal-actions">
                <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
                  Cancel
                </button>
                <button type="submit" className="btn-danger" disabled={loading || !code}>
                  {loading ? "Disabling..." : "Disable 2FA"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
