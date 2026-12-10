const GOLD = "#C9A84C";

const styles = `
.gallery-section {
  background: #ffffff;
  padding: 6.5rem 4rem;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3.5rem;
}
.gal-item {
  overflow: hidden;
  position: relative;
  cursor: pointer;
  border-radius: 4px;
  background: #46433b;
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}
.gal-item img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
}
.gal-item:hover img {
  transform: scale(1.08);
}
.gal-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(88,85,75,0.95) 0%, rgba(88,85,75,0.5) 70%, transparent 100%);
  color: #fff;
  padding: 1.5rem 1.25rem 1rem;
  font-size: 0.82rem;
  letter-spacing: 0.5px;
  line-height: 1.4;
  transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  border-bottom: 2px solid ${GOLD};
}
.gal-item:hover .gal-caption {
  transform: translateY(0);
}

@media (max-width: 1024px) {
  .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
}

@media (max-width: 640px) {
  .gallery-section { padding: 4rem 1.5rem; }
  .gallery-grid { grid-template-columns: 1fr; margin-top: 2.5rem; }
  .gal-item img { height: 260px; }
  .gal-caption { transform: translateY(0); } /* Always visible on mobile touch */
}
`;

export default function GallerySection({ gallery = [] }) {
  const items = gallery.filter((g) => g.url);

  return (
    <>
      <style>{styles}</style>

      <section id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-label">Visual Journey</div>
          <h2 className="section-title">
            Visual <em>Archive</em>
          </h2>
          <div className="section-divider" />

          {items.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "3rem 1.5rem",
                background: "#fafafa",
                border: "1px dashed rgba(0,0,0,0.12)",
                borderRadius: "4px",
                margin: "2rem auto",
                maxWidth: "600px",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                📸
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.2rem",
                  color: "#111",
                  marginBottom: "0.5rem",
                }}
              >
                Gallery Updating
              </h3>
              <p style={{ color: "#666", fontSize: "0.88rem", margin: 0 }}>
                Site photography and visual documentation will appear here once
                published.
              </p>
            </div>
          ) : (
            <div className="gallery-grid">
              {items.map((g) => (
                <div key={g.id} className="gal-item">
                  <img
                    src={g.url}
                    alt={g.caption || "HorizonStudio Site Project"}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80";
                    }}
                  />
                  {g.caption && <div className="gal-caption">{g.caption}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
