import { useState, useMemo } from "react";
import { api } from "../api.js";
import { parseVideoUrl } from "../utils/video.js";

const GOLD = "#C9A84C";

export default function AdminHero({ hero, homeVideo, setData }) {
  const [saving, setSaving] = useState(false);
  const [uploadingSlide, setUploadingSlide] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [deletingVideo, setDeletingVideo] = useState(false);
  const [status, setStatus] = useState(null);

  const safeHero = hero || {};
  const hv = homeVideo || { url: "", title: "", description: "" };

  const update = (field) => (e) => {
    setStatus(null);
    setData((d) => ({
      ...d,
      hero: { ...(d.hero || {}), [field]: e.target.value },
    }));
  };

  const slideUrlsText = Array.isArray(safeHero.slideUrls)
    ? safeHero.slideUrls.join("\n")
    : "";

  const cleanedSlides = useMemo(
    () =>
      (Array.isArray(safeHero.slideUrls) ? safeHero.slideUrls : [])
        .map((l) => (typeof l === "string" ? l.trim() : ""))
        .filter(Boolean),
    [safeHero.slideUrls]
  );

  // Preserve newlines/blank lines while typing; trimming & filtering happens on save and preview.
  const updateSlides = (e) => {
    setStatus(null);
    const lines = e.target.value.split("\n");
    setData((d) => ({
      ...d,
      hero: { ...(d.hero || {}), slideUrls: lines },
    }));
  };

  const handleRemoveSlide = (indexToRemove) => {
    setStatus(null);
    const nextSlides = cleanedSlides.filter((_, idx) => idx !== indexToRemove);
    setData((d) => ({
      ...d,
      hero: { ...(d.hero || {}), slideUrls: nextSlides },
    }));
  };

  const onHeroSlideFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingSlide(true);
    setStatus(null);
    try {
      const res = await api.uploadHeroSlide(file);
      const uploadedUrl = (res?.url || "").trim();
      if (uploadedUrl) {
        setData((d) => {
          const current = (Array.isArray(d.hero?.slideUrls) ? d.hero.slideUrls : [])
            .map((l) => (typeof l === "string" ? l.trim() : ""))
            .filter(Boolean);
          return {
            ...d,
            hero: { ...(d.hero || {}), slideUrls: [...current, uploadedUrl] },
          };
        });
        setStatus({
          type: "success",
          text: "Slide image uploaded. Click Save Changes to publish it on the homepage.",
        });
      }
    } catch (err) {
      setStatus({ type: "error", text: "Slide upload failed: " + err.message });
    } finally {
      setUploadingSlide(false);
    }
  };

  const parsedVideo = useMemo(() => parseVideoUrl(hv.url), [hv.url]);
  const isVideoActive = parsedVideo.kind !== "none";

  const updateHomeVideo = (field) => (e) => {
    setStatus(null);
    setData((d) => ({
      ...d,
      homeVideo: { ...(d.homeVideo || hv), [field]: e.target.value },
    }));
  };

  const onHomeVideoFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingVideo(true);
    setStatus(null);
    try {
      const res = await api.uploadHomeVideo(file);
      setData((d) => ({
        ...d,
        homeVideo: { ...(d.homeVideo || hv), url: res?.url || "" },
      }));
      setStatus({
        type: "success",
        text: "Video uploaded to Cloudinary. Click Save Changes to save heading, description, and hero updates.",
      });
    } catch (err) {
      setStatus({ type: "error", text: "Video upload failed: " + err.message });
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleDeleteVideo = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete and remove the featured video from the homepage? This will clear the video URL, section heading, and description."
    );
    if (!confirmed) return;

    setDeletingVideo(true);
    setStatus(null);
    try {
      await api.deleteHomeVideo();
      setData((d) => ({
        ...d,
        homeVideo: { url: "", title: "", description: "" },
      }));
      setStatus({ type: "success", text: "Featured video deleted from homepage." });
    } catch (err) {
      setStatus({ type: "error", text: "Failed to delete video: " + err.message });
    } finally {
      setDeletingVideo(false);
    }
  };

  const handleClearUrlOnly = () => {
    setStatus(null);
    setData((d) => ({
      ...d,
      homeVideo: { ...(d.homeVideo || hv), url: "" },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const nextHero = {
        title: safeHero.title ?? "",
        subtitle: safeHero.subtitle ?? "",
        tagline: safeHero.tagline ?? "",
        slideUrls: cleanedSlides,
      };
      const nextVideo = {
        url: (hv.url ?? "").trim(),
        title: (hv.title ?? "").trim(),
        description: (hv.description ?? "").trim(),
      };

      const payload = {
        "hero.title": nextHero.title,
        "hero.subtitle": nextHero.subtitle,
        "hero.tagline": nextHero.tagline,
        "hero.slideUrls": JSON.stringify(nextHero.slideUrls),
        "homeVideo.url": nextVideo.url,
        "homeVideo.title": nextVideo.title,
        "homeVideo.description": nextVideo.description,
      };

      await api.updateConfigAll(payload);
      setData((d) => ({
        ...d,
        hero: { ...(d.hero || {}), ...nextHero },
        homeVideo: { ...(d.homeVideo || {}), ...nextVideo },
      }));
      setStatus({ type: "success", text: "Homepage content saved successfully!" });
    } catch (err) {
      setStatus({ type: "error", text: "Failed to save: " + err.message });
    } finally {
      setSaving(false);
    }
  };

  const previewSlide = cleanedSlides[0] || "";
  const previewTitle = (safeHero.title ?? "").trim() || "Building Dreams,";
  const previewSubtitle = (safeHero.subtitle ?? "").trim() || "Crafting Legacies";
  const previewTagline =
    (safeHero.tagline ?? "").trim() || "Pune's Premier Project Management Consultancy";

  return (
    <div className="admin-section">
      <div className="admin-section-header">
        <h2>Homepage Content</h2>
        <button
          type="button"
          className="add-btn"
          onClick={handleSave}
          disabled={saving || uploadingSlide || uploadingVideo || deletingVideo}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div style={{ padding: "1.5rem" }}>
        {status && (
          <div
            role="status"
            style={{
              marginBottom: "1.25rem",
              padding: "0.85rem 1.1rem",
              borderRadius: "6px",
              fontSize: "0.85rem",
              fontWeight: 500,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "0.75rem",
              background:
                status.type === "error"
                  ? "rgba(220, 38, 38, 0.1)"
                  : "rgba(34, 197, 94, 0.12)",
              border:
                status.type === "error"
                  ? "1px solid rgba(220, 38, 38, 0.35)"
                  : "1px solid rgba(34, 197, 94, 0.35)",
              color: status.type === "error" ? "#B91C1C" : "#15803D",
            }}
          >
            <span>{status.text}</span>
            <button
              type="button"
              onClick={() => setStatus(null)}
              aria-label="Dismiss notification"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "inherit",
                fontSize: "1rem",
                lineHeight: 1,
                padding: "0 0.25rem",
              }}
            >
              ×
            </button>
          </div>
        )}

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Hero Title</label>
            <input
              className="field-input"
              value={safeHero.title ?? ""}
              onChange={update("title")}
              placeholder="Building Dreams,"
            />
          </div>
          <div className="field-group">
            <label className="field-label">Hero Subtitle (italic gold)</label>
            <input
              className="field-input"
              value={safeHero.subtitle ?? ""}
              onChange={update("subtitle")}
              placeholder="Crafting Legacies"
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Tagline (uppercase text below title)</label>
          <input
            className="field-input"
            value={safeHero.tagline ?? ""}
            onChange={update("tagline")}
            placeholder="Pune's Premier Project Management Consultancy"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Hero background slides (one image URL per line)</label>
          <textarea
            className="field-input"
            rows={5}
            value={slideUrlsText}
            onChange={updateSlides}
            placeholder="https://images.unsplash.com/..."
            style={{ resize: "vertical", fontFamily: "monospace", fontSize: "0.85rem" }}
          />
          <div
            style={{
              marginTop: "0.75rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.45rem 0.9rem",
                borderRadius: "4px",
                border: "1px solid rgba(201,168,76,0.45)",
                background: "rgba(201,168,76,0.12)",
                color: "#55331c",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: uploadingSlide ? "not-allowed" : "pointer",
              }}
            >
              <span>{uploadingSlide ? "Uploading slide..." : "+ Upload Slide Image"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={onHeroSlideFile}
                disabled={uploadingSlide}
                style={{ display: "none" }}
              />
            </label>
            <span style={{ fontSize: "0.78rem", color: "#6B7280" }}>
              {cleanedSlides.length} {cleanedSlides.length === 1 ? "slide" : "slides"} configured
            </span>
          </div>

          {cleanedSlides.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                gap: "0.75rem",
                marginTop: "0.9rem",
              }}
            >
              {cleanedSlides.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  style={{
                    border: "1px solid rgba(0,0,0,0.1)",
                    borderRadius: "4px",
                    overflow: "hidden",
                    background: "#111",
                    position: "relative",
                  }}
                >
                  <img
                    src={url}
                    alt={`Hero slide ${idx + 1}`}
                    style={{
                      width: "100%",
                      height: "84px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      padding: "0.35rem 0.5rem",
                      background: "#fff",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "0.72rem",
                      color: "#555",
                    }}
                  >
                    <span>Slide {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSlide(idx)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#DC2626",
                        cursor: "pointer",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        padding: 0,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Preview */}
        <div
          style={{
            marginTop: "2rem",
            padding: "3.25rem 2rem",
            background: previewSlide
              ? `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.72)), url("${previewSlide}") center/cover no-repeat`
              : "#0a0a0a",
            textAlign: "center",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: "6px",
          }}
        >
          <div
            style={{
              fontSize: ".65rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: GOLD,
              marginBottom: "1rem",
              fontWeight: 600,
            }}
          >
            Project Management Consultancy
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2.2rem",
              color: "#fff",
              lineHeight: 1.2,
            }}
          >
            {previewTitle}{" "}
            <em style={{ fontStyle: "italic", color: GOLD }}>{previewSubtitle}</em>
          </div>
          <div
            style={{
              fontSize: ".75rem",
              color: "rgba(255,255,255,0.65)",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginTop: "1rem",
            }}
          >
            {previewTagline}
          </div>
        </div>

        <div className="field-note" style={{ marginTop: "1.5rem" }}>
          ✓ Click "Save Changes" to persist your updates to the server.
          The home hero cycles through these images as a full-screen background slider.
        </div>

        <hr
          style={{
            margin: "2.5rem 0",
            border: "none",
            borderTop: "1px solid rgba(201,168,76,0.25)",
          }}
        />

        {/* Featured Video Section */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "0.75rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", margin: 0 }}>
              Featured video (below About)
            </h3>
            {isVideoActive ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  background: "rgba(34, 197, 94, 0.15)",
                  color: "#16A34A",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                }}
              >
                ● Active on Homepage
              </span>
            ) : (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  background: "rgba(156, 163, 175, 0.15)",
                  color: "#6B7280",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                }}
              >
                ○ Not Displayed
              </span>
            )}
          </div>

          {(hv.url || hv.title || hv.description) && (
            <button
              type="button"
              onClick={handleDeleteVideo}
              disabled={deletingVideo || saving}
              style={{
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                border: "none",
                padding: "0.5rem 1.1rem",
                borderRadius: "6px",
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: deletingVideo ? "not-allowed" : "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                transition: "background-color 0.15s ease",
                boxShadow: "0 2px 6px rgba(220, 38, 38, 0.25)",
              }}
              title="Delete featured video from database and homepage"
            >
              <span>🗑️</span>
              <span>{deletingVideo ? "Deleting..." : "Delete Video"}</span>
            </button>
          )}
        </div>

        <p className="field-note" style={{ marginBottom: "1.25rem" }}>
          Shown on the home page directly under the About section. Upload an MP4/WebM to Cloudinary, or paste a
          YouTube/Vimeo link or any direct video URL. When deleted or cleared, this entire section is automatically hidden from the public website.
        </p>

        {/* Video active preview card if URL exists */}
        {isVideoActive && (
          <div
            style={{
              marginBottom: "1.5rem",
              padding: "1.25rem",
              borderRadius: "8px",
              background: "#111827",
              border: "1px solid rgba(201,168,76,0.3)",
              color: "#fff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.75rem",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: GOLD,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                🎬 Live Video Preview
              </span>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <a
                  href={(hv.url || "").trim()}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    fontSize: "0.8rem",
                    textDecoration: "underline",
                    alignSelf: "center",
                  }}
                >
                  Open Direct Link ↗
                </a>
                <button
                  type="button"
                  onClick={handleDeleteVideo}
                  disabled={deletingVideo || saving}
                  style={{
                    background: "transparent",
                    color: "#EF4444",
                    border: "1px solid rgba(239, 68, 68, 0.5)",
                    padding: "0.3rem 0.75rem",
                    borderRadius: "4px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: deletingVideo ? "not-allowed" : "pointer",
                  }}
                >
                  {deletingVideo ? "Deleting..." : "🗑️ Delete Video"}
                </button>
              </div>
            </div>

            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 9",
                maxWidth: "600px",
                margin: "0 auto",
                borderRadius: "6px",
                overflow: "hidden",
                background: "#000",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {parsedVideo.kind === "youtube" && (
                <iframe
                  title="Featured video preview"
                  src={`${parsedVideo.embedUrl}?rel=0`}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
              {parsedVideo.kind === "vimeo" && (
                <iframe
                  title="Featured video preview"
                  src={parsedVideo.embedUrl}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
              {parsedVideo.kind === "src" && (
                <video
                  key={parsedVideo.src}
                  src={parsedVideo.src}
                  controls
                  playsInline
                  preload="metadata"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
                >
                  Your browser does not support embedded video.
                </video>
              )}
            </div>
          </div>
        )}

        <div className="field-group">
          <label className="field-label">Video URL</label>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input
              className="field-input"
              value={hv.url ?? ""}
              onChange={updateHomeVideo("url")}
              placeholder="https://… (Cloudinary after upload, or YouTube/Vimeo)"
              style={{ fontFamily: "monospace", fontSize: "0.85rem", flex: 1 }}
            />
            {hv.url && (
              <button
                type="button"
                onClick={handleClearUrlOnly}
                style={{
                  padding: "0.55rem 0.85rem",
                  fontSize: "0.8rem",
                  background: "rgba(239, 68, 68, 0.1)",
                  color: "#DC2626",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: "4px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  fontWeight: 500,
                }}
                title="Clear current URL field"
              >
                Clear URL
              </button>
            )}
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Upload video file (Cloudinary)</label>
          <input
            type="file"
            accept="video/*"
            onChange={onHomeVideoFile}
            disabled={uploadingVideo}
            style={{ fontSize: "0.9rem" }}
          />
          {uploadingVideo && <span style={{ marginLeft: "0.75rem", color: GOLD }}>Uploading…</span>}
        </div>

        <div className="field-group">
          <label className="field-label">Section heading (optional)</label>
          <input
            className="field-input"
            value={hv.title ?? ""}
            onChange={updateHomeVideo("title")}
            placeholder="See our work in motion"
          />
        </div>

        <div className="field-group">
          <label className="field-label">Description (optional)</label>
          <textarea
            className="field-input"
            rows={4}
            value={hv.description ?? ""}
            onChange={updateHomeVideo("description")}
            placeholder="Short paragraph shown above the video…"
            style={{ resize: "vertical" }}
          />
        </div>
      </div>
    </div>
  );
}
