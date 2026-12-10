const GOLD = "#C9A84C";

const styles = `
.testimonials-section {
  background: #F8F6F2;
  padding: 6.5rem 4rem;
}
.testi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3.5rem;
}
.testi-card {
  background: #ffffff;
  padding: 2.5rem 2rem;
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 4px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}
.testi-card:hover {
  border-color: rgba(201,168,76,0.4);
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.06);
}
.testi-quote-mark {
  font-family: 'Playfair Display', serif;
  font-size: 3.5rem;
  line-height: 1;
  color: ${GOLD};
  opacity: 0.3;
  position: absolute;
  top: 1.5rem;
  right: 1.75rem;
  user-select: none;
}
.testi-stars {
  color: ${GOLD};
  font-size: 1.15rem;
  margin-bottom: 1.25rem;
  letter-spacing: 2px;
}
.testi-text {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.15rem;
  line-height: 1.75;
  color: #333;
  font-style: italic;
  margin-bottom: 1.75rem;
  flex-grow: 1;
}
.testi-author-wrap {
  border-top: 1px solid rgba(0,0,0,0.06);
  padding-top: 1.25rem;
}
.testi-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: #111;
}
.testi-company {
  font-size: 0.78rem;
  color: #777;
  margin-top: 0.2rem;
}

@media (max-width: 1024px) {
  .testi-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
}

@media (max-width: 768px) {
  .testimonials-section { padding: 4rem 1.5rem; }
  .testi-grid { grid-template-columns: 1fr; margin-top: 2.5rem; }
  .testi-card { padding: 2rem 1.5rem; }
}
`;

export default function TestimonialsSection({ testimonials = [] }) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <>
      <style>{styles}</style>

      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-label">Client Voices</div>
          <h2 className="section-title">
            What Our <em>Clients Say</em>
          </h2>
          <div className="section-divider" />

          <div className="testi-grid">
            {testimonials.map((t) => {
              const rating = Math.max(1, Math.min(5, Number(t.rating) || 5));
              return (
                <div key={t.id} className="testi-card">
                  <span className="testi-quote-mark" aria-hidden="true">“</span>
                  <div className="testi-stars" aria-label={`${rating} out of 5 stars`}>
                    {"★".repeat(rating)}
                  </div>
                  <p className="testi-text">"{t.text}"</p>
                  <div className="testi-author-wrap">
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-company">{t.company}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
