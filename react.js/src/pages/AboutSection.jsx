const GOLD = "#C9A84C";

const styles = `
.about-section {
  background: #ffffff;
  padding: 6.5rem 4rem;
  overflow: hidden;
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
  margin-top: 3.5rem;
}
.about-img-wrap {
  position: relative;
}
.about-img {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 20px 45px rgba(0,0,0,0.12);
}
.about-img img {
  width: 100%;
  height: 540px;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}
.about-img:hover img {
  transform: scale(1.03);
}
.about-img-accent {
  position: absolute;
  bottom: -1.5rem;
  right: -1.5rem;
  width: 160px;
  height: 160px;
  background: linear-gradient(135deg, ${GOLD} 0%, #E8C97A 100%);
  z-index: -1;
  border-radius: 4px;
}
.about-quote {
  border-left: 3px solid ${GOLD};
  padding: 0.5rem 0 0.5rem 1.5rem;
  margin: 1.75rem 0;
  background: rgba(201,168,76,0.04);
  border-radius: 0 4px 4px 0;
}
.about-quote p {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-style: italic;
  font-size: 1.25rem;
  color: #222;
  line-height: 1.6;
}
.about-story {
  color: #4a4a4a;
  line-height: 1.85;
  font-size: 0.95rem;
  margin-bottom: 1.25rem;
}
.about-stat {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-top: 2.25rem;
}
.astat {
  border: 1px solid rgba(0,0,0,0.08);
  padding: 1.35rem;
  border-radius: 4px;
  background: #FAFAFA;
  transition: all 0.25s ease;
}
.astat:hover {
  border-color: ${GOLD};
  transform: translateY(-2px);
  background: #fff;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}
.astat-n {
  font-family: 'Playfair Display', serif;
  font-size: 2.1rem;
  color: ${GOLD};
  font-weight: 700;
  line-height: 1.1;
}
.astat-l {
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #666;
  margin-top: 0.35rem;
  font-weight: 500;
}

@media (max-width: 1024px) {
  .about-grid { gap: 3rem; }
  .about-img img { height: 440px; }
}

@media (max-width: 768px) {
  .about-section { padding: 4rem 1.5rem; }
  .about-grid { grid-template-columns: 1fr; gap: 3rem; margin-top: 2.5rem; }
  .about-img img { height: 320px; }
  .about-img-accent { display: none; }
  .about-stat { gap: 1rem; }
}
`;

export default function AboutSection({ about }) {
  const story = about?.story || "HorizonStudio is Pune's leading project management consulting firm with deep expertise across residential, commercial, and industrial construction. Founded with a passion for architectural rigor and a strict 'No Compromise' culture, we act as a single point of responsibility from groundbreaking to final handover.";
  const vision = about?.vision || "To be a trusted and leading Project Management Consultancy, recognized for delivering high-quality residential and commercial projects through professional excellence, innovative project controls, and uncompromising integrity.";
  const mission = about?.mission || "To deliver comprehensive project management consultancy services ensuring timely, cost-effective, and quality-driven project execution. Coordinating all stakeholders for seamless, clash-free project delivery.";

  return (
    <>
      <style>{styles}</style>

      <section id="about" className="about-section">
        <div className="container">
          <div className="section-label">About Us</div>
          <h2 className="section-title">
            Pune's Most Trusted <em>Construction Partners</em>
          </h2>
          <div className="section-divider" />

          <div className="about-grid">
            {/* Image */}
            <div className="about-img-wrap">
              <div className="about-img">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
                  alt="About HorizonStudio"
                  loading="lazy"
                />
              </div>
              <div className="about-img-accent" aria-hidden="true" />
            </div>

            {/* Content */}
            <div>
              <p className="about-story">{story}</p>

              <div className="about-quote">
                <p>"{vision}"</p>
                {about?.founder && (
                  <div style={{ marginTop: "0.6rem", fontSize: "0.88rem", color: GOLD, fontWeight: 600 }}>
                    — {about.founder}{about.founderRole ? `, ${about.founderRole}` : ""}
                  </div>
                )}
              </div>

              <p className="about-story" style={{ color: "#666", fontSize: "0.9rem" }}>
                {mission}
              </p>

              <div className="about-stat">
                <div className="astat">
                  <div className="astat-n">10+</div>
                  <div className="astat-l">Years Experience</div>
                </div>
                <div className="astat">
                  <div className="astat-n">50+</div>
                  <div className="astat-l">Projects Delivered</div>
                </div>
                <div className="astat">
                  <div className="astat-n">100%</div>
                  <div className="astat-l">Client Satisfaction</div>
                </div>
                <div className="astat">
                  <div className="astat-n">4</div>
                  <div className="astat-l">Key Segments</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
