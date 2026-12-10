import { useState, useRef } from "react";
import { api } from "../../../api.js";

export default function AvatarUploadModal({ isOpen, currentAvatarUrl, onClose, onUploadSuccess, onRemoveSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setError("");
    if (!file) return;

    // Validate MIME
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      setError("Please select a valid image file (JPEG, PNG, or WebP).");
      return;
    }

    // Validate size: 5MB
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size exceeds 5MB limit. Please choose a smaller file.");
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an image file first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const updatedProfile = await api.uploadAvatar(selectedFile);
      onUploadSuccess?.(updatedProfile);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to upload avatar photo.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    if (!window.confirm("Are you sure you want to remove your profile photo?")) return;
    setLoading(true);
    setError("");
    try {
      const updatedProfile = await api.removeAvatar();
      onRemoveSuccess?.(updatedProfile);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to remove avatar photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-modal-overlay">
      <div className="profile-modal-card avatar-modal-card">
        <div className="profile-modal-header">
          <div className="profile-modal-title">
            <span className="profile-modal-icon">📸</span>
            <div>
              <h3>Admin Profile Photo</h3>
              <p>Upload a high-resolution corporate photo for your real estate profile</p>
            </div>
          </div>
          <button type="button" className="profile-modal-close" onClick={onClose} disabled={loading}>
            ✕
          </button>
        </div>

        {error && <div className="profile-alert profile-alert-danger">{error}</div>}

        <div className="avatar-preview-area">
          <div className="avatar-circle-preview">
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" />
            ) : currentAvatarUrl ? (
              <img src={currentAvatarUrl} alt="Current Avatar" />
            ) : (
              <span className="avatar-preview-placeholder">HS</span>
            )}
          </div>
          <div className="avatar-preview-info">
            <h4>{selectedFile ? selectedFile.name : currentAvatarUrl ? "Current Avatar Active" : "No Photo Set"}</h4>
            <p>Recommended format: Square (1:1), 400x400px or higher. Max 5MB.</p>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg,image/png,image/webp"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <div className="avatar-file-buttons">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
              >
                Browse Image
              </button>
              {currentAvatarUrl && !selectedFile && (
                <button
                  type="button"
                  className="btn-danger-outline"
                  onClick={handleRemove}
                  disabled={loading}
                >
                  Remove Photo
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="profile-modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button
            type="button"
            className="btn-save"
            onClick={handleUpload}
            disabled={loading || !selectedFile}
          >
            {loading ? "Uploading to Cloud..." : "Save Photo"}
          </button>
        </div>
      </div>
    </div>
  );
}
