const GOLD = "#C9A84C";

const styles = `
.services-section {
  background: #F8F6F2;
  padding: 6.5rem 4rem;
}

.revision-banner {
  background: #ffffff;
  border: 1px solid rgba(201,168,76, 0.35);
  border-left: 5px solid ${GOLD};
  padding: 1.5rem 2.25rem;
  margin: 2.5rem 0 3.5rem;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 8px 24px rgba(0,0,0,0.03);
}

.revision-icon {
  font-size: 2.2rem;
  line-height: 1;
  flex-shrink: 0;
}
.revision-text strong {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  color: #111;
  font-weight: 600;
  display: block;
}
.revision-text p {
  font-size: 0.88rem;
  color: #555;
  margin-top: 0.25rem;
  line-height: 1.5;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1.5rem;
}
.service-card {
  background: #ffffff;
  padding: 2.25rem 1.75rem;
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 4px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}
.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: ${GOLD};
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 4px 4px 0 0;
}
.service-card:hover {
  border-color: rgba(201,168,76,0.4);
  transform: translateY(-5px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.08);
}
.service-card:hover::before {
  opacity: 1;
}
.service-icon-box {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  background: rgba(201,168,76,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  margin-bottom: 1.25rem;
}
.service-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.85rem;
  color: #111;
  line-height: 1.35;
}
.service-desc {
  font-size: 0.84rem;
  color: #555;
  line-height: 1.75;
  flex-grow: 1;
}

@media (max-width: 1200px) {
  .services-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 768px) {
  .services-section { padding: 4rem 1.5rem; }
  .services-grid { grid-template-columns: 1fr; gap: 1.25rem; }
  .revision-banner { flex-direction: column; text-align: center; padding: 1.5rem; gap: 1rem; }
}
`;

export default function ServicesSection({ services = [] }) {
  return (
    <>
      <style>{styles}</style>

      <section id="services" className="services-section">
        <div className="container">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">
            Our <em>Expertise</em>
          </h2>
          <div className="section-divider" />

          {/* 3 Revision Rounds Callout */}
          <div className="revision-banner">
            <div className="revision-icon" aria-hidden="true">🔄</div>
            <div className="revision-text">
              <strong>3 Revision Rounds Guaranteed</strong>
              <p>We believe in absolute precision. We refine and coordinate the architectural, structural, and MEP plans with all stakeholders until they align flawlessly with your vision.</p>
            </div>
          </div>

          {services.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1.5rem", background: "#ffffff", border: "1px dashed rgba(201,168,76,0.35)", borderRadius: "4px", margin: "2rem auto", maxWidth: "600px" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>🏗️</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#111", marginBottom: "0.5rem" }}>Services Updating</h3>
              <p style={{ color: "#666", fontSize: "0.88rem", margin: 0 }}>Our comprehensive range of construction and project management services will be displayed here soon.</p>
            </div>
          ) : (
            <div className="services-grid">
              {services.map((s) => (
                <div key={s.id} className="service-card">
                  <div className="service-icon-box">{s.icon || "🏗️"}</div>
                  <div className="service-title">{s.title}</div>
                  <p className="service-desc">{s.description || s.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
