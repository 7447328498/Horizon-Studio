import { useState } from "react";
import { PROJECT_IMAGES } from "../data/initialData.js";

const GOLD = "#C9A84C";

const styles = `
.projects-section {
  background: #58554b;
  padding: 6.5rem 4rem;
}
.projects-section .section-title {
  color: #fff;
}

.proj-filter {
  display: flex;
  gap: 0.75rem;
  margin: 2.5rem 0 3.5rem;
  flex-wrap: wrap;
}
.filter-btn {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.18);
  color: rgba(255,255,255,0.7);
  padding: 0.55rem 1.6rem;
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  border-radius: 3px;
}
.filter-btn:hover {
  border-color: ${GOLD};
  color: ${GOLD};
  background: rgba(201,168,76,0.06);
}
.filter-btn.active {
  border-color: ${GOLD};
  background: ${GOLD};
  color: #000;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(201,168,76,0.3);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.proj-card {
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  background: #46433b;
  border: 1px solid rgba(255,255,255,0.12);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.proj-card:hover {
  transform: translateY(-6px);
  border-color: rgba(201,168,76,0.4);
  box-shadow: 0 20px 45px rgba(0,0,0,0.5);
}
.proj-card-img-wrap {
  width: 100%;
  height: 300px;
  overflow: hidden;
  position: relative;
}
.proj-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s ease;
  display: block;
}
.proj-card:hover img {
  transform: scale(1.06);
}

.proj-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(88,85,75,0.95) 0%, rgba(88,85,75,0.6) 45%, transparent 80%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1.75rem;
}
.proj-cat {
  font-size: 0.65rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: ${GOLD};
  font-weight: 600;
  margin-bottom: 0.35rem;
}
.proj-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  color: #fff;
  font-weight: 500;
  line-height: 1.3;
}
.proj-loc {
  font-size: 0.78rem;
  color: rgba(255,255,255,0.65);
  margin-top: 0.35rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}
.proj-meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255,255,255,0.1);
}
.proj-area {
  font-size: 0.78rem;
  color: #E8C97A;
  font-weight: 500;
}
.proj-client {
  font-size: 0.72rem;
  color: rgba(255,255,255,0.45);
}

.proj-status {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: 0.65rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 0.35rem 0.85rem;
  background: rgba(10,10,10,0.75);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  font-weight: 600;
  backdrop-filter: blur(8px);
  border-radius: 2px;
  z-index: 2;
}
.proj-status.ongoing {
  background: rgba(201,168,76,0.9);
  color: #000;
  border-color: ${GOLD};
}
.proj-status.completed {
  background: rgba(42,106,42,0.85);
  color: #fff;
  border-color: rgba(42,106,42,0.9);
}

@media (max-width: 1024px) {
  .projects-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
}

@media (max-width: 768px) {
  .projects-section { padding: 4rem 1.5rem; }
  .projects-grid { grid-template-columns: 1fr; }
  .proj-card-img-wrap { height: 260px; }
}
`;

const FILTERS = ["All", "Residential", "Commercial", "Industrial"];

export default function ProjectsSection({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <style>{styles}</style>

      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-label">Our Work</div>
          <h2 className="section-title">
            Featured <em>Projects</em>
          </h2>
          <div className="section-divider" />

          {/* Filter Buttons */}
          <div className="proj-filter">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`filter-btn${activeFilter === f ? " active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid or Empty State */}
          {projects.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.15)", borderRadius: "4px", margin: "2rem auto", maxWidth: "600px" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🏛️</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#fff", marginBottom: "0.5rem" }}>Portfolio In Progress</h3>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", margin: 0 }}>Featured projects are being updated. Check back soon or contact us to see recent work.</p>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1.5rem", color: "rgba(255,255,255,0.5)" }}>
              No projects found under the "{activeFilter}" category.
            </div>
          ) : (
            <div className="projects-grid">
              {filtered.map((p, i) => {
                const fallbackImg =
                  PROJECT_IMAGES.length > 0
                    ? PROJECT_IMAGES[i % PROJECT_IMAGES.length]
                    : "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80";
                const imgSrc =
                  (p.imageUrl && p.imageUrl.trim()) ||
                  (p.images && p.images.length > 0 && p.images[0]) ||
                  fallbackImg;
                const isOngoing = (p.status || "").toLowerCase().includes("ongoing");

                return (
                  <div key={p.id} className="proj-card">
                    <div className="proj-card-img-wrap">
                      <span className={`proj-status ${isOngoing ? "ongoing" : "completed"}`}>
                        {p.status || "Ongoing"}
                      </span>
                      <img
                        src={imgSrc}
                        alt={p.name}
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = fallbackImg;
                        }}
                      />
                      <div className="proj-overlay">
                        <div className="proj-cat">{p.category}</div>
                        <div className="proj-name">{p.name}</div>
                        <div className="proj-loc">📍 {p.location}</div>
                        <div className="proj-meta-row">
                          <span className="proj-area">{p.area}</span>
                          {p.client && <span className="proj-client">By {p.client}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
