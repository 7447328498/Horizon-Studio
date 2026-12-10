import { useMemo } from "react";
import { parseVideoUrl } from "../utils/video.js";

const styles = `
.home-video-section {
  background: #58554b;
  color: #fff;
  padding: 5rem 4rem;
  border-top: 1px solid rgba(201,168,76,0.15);
}
.home-video-inner { max-width: 1100px; margin: 0 auto; }
.home-video-head { text-align: center; margin-bottom: 2.5rem; }
.home-video-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 600;
  line-height: 1.25;
  color: #fff;
}
.home-video-desc {
  margin-top: 1.25rem;
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
  font-size: 0.95rem;
  line-height: 1.8;
  color: rgba(255,255,255,0.72);
}
.home-video-frame {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(201,168,76,0.25);
  box-shadow: 0 24px 60px rgba(0,0,0,0.45);
  aspect-ratio: 16 / 9;
  background: #111;
}
.home-video-frame iframe,
.home-video-frame video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
@media (max-width: 768px) {
  .home-video-section { padding: 3.5rem 1.5rem; }
}
`;

export default function HomeVideoSection({ homeVideo }) {
  const parsed = useMemo(() => parseVideoUrl(homeVideo?.url), [homeVideo?.url]);
  const title = (homeVideo?.title || "").trim();
  const description = (homeVideo?.description || "").trim();
  const hasMedia = parsed.kind !== "none";

  if (!hasMedia) return null;

  return (
    <>
      <style>{styles}</style>
      <section id="studio-video" className="home-video-section" aria-label="Featured video">
        <div className="home-video-inner">
          {(title || description) && (
            <div className="home-video-head">
              {title && <h2 className="home-video-title">{title}</h2>}
              {description && <p className="home-video-desc">{description}</p>}
            </div>
          )}

          {hasMedia && (
            <div className="home-video-frame">
              {parsed.kind === "youtube" && (
                <iframe
                  title="Featured studio video"
                  src={`${parsed.embedUrl}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
              {parsed.kind === "vimeo" && (
                <iframe
                  title="Featured studio video"
                  src={parsed.embedUrl}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
              {parsed.kind === "src" && (
                <video src={parsed.src} controls playsInline preload="metadata">
                  Your browser does not support embedded video.
                </video>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
