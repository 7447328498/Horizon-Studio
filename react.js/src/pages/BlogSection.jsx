import React from "react";
import { useNavigate } from "react-router-dom";

const GOLD = "#C9A84C";

const styles = `
.blog-section {
  background: #58554b;
  padding: 6.5rem 4rem;
}
.blog-section .section-title {
  color: #fff;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3.5rem;
}
.blog-card {
  background: #46433b;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 4px;
  overflow: hidden;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  display: flex;
  flex-direction: column;
}
.blog-card:hover {
  border-color: rgba(201,168,76,0.4);
  transform: translateY(-5px);
  box-shadow: 0 16px 36px rgba(0,0,0,0.6);
}
.blog-img-wrap {
  width: 100%;
  height: 220px;
  overflow: hidden;
  position: relative;
  background: #3c3a33;
}
.blog-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}
.blog-card:hover img {
  transform: scale(1.06);
}
.blog-body {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.blog-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}
.blog-tag {
  font-size: 0.62rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${GOLD};
  border: 1px solid rgba(201,168,76,0.35);
  padding: 0.2rem 0.65rem;
  border-radius: 2px;
  font-weight: 500;
}
.blog-date {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.45);
  margin-bottom: 0.5rem;
}
.blog-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  color: #fff;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 0.85rem;
  transition: color 0.25s;
}
.blog-card:hover .blog-title {
  color: ${GOLD};
}
.blog-excerpt {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.55);
  line-height: 1.75;
  margin-bottom: 1.25rem;
  flex-grow: 1;
}
.blog-read-more {
  font-size: 0.78rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${GOLD};
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: gap 0.2s;
}
.blog-card:hover .blog-read-more {
  gap: 0.7rem;
}

@media (max-width: 1024px) {
  .blog-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
}

@media (max-width: 768px) {
  .blog-section { padding: 4rem 1.5rem; }
  .blog-grid { grid-template-columns: 1fr; margin-top: 2.5rem; }
  .blog-img-wrap { height: 200px; }
}
`;

export default function BlogSection({ blogs = [] }) {
  const navigate = useNavigate();

  return (
    <>
      <style>{styles}</style>

      <section id="blog" className="blog-section">
        <div className="container">
          <div className="section-label">Insights</div>
          <h2 className="section-title">
            Latest <em>Articles</em>
          </h2>
          <div className="section-divider" />

          {blogs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem", background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.15)", borderRadius: "4px", margin: "2rem auto", maxWidth: "600px" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✍️</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#fff", marginBottom: "0.5rem" }}>Articles Coming Soon</h3>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.9rem", margin: 0 }}>Our project management insights and engineering field notes will be published soon.</p>
            </div>
          ) : (
            <div className="blog-grid">
              {blogs.map((b) => (
                <div 
                  key={b.id} 
                  className="blog-card"
                  onClick={() => navigate(`/blog/${b.id}`)}
                >
                  <div className="blog-img-wrap">
                    {b.image ? (
                      <img
                        src={b.image}
                        alt={b.title}
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80";
                        }}
                      />
                    ) : (
                      <div style={{ width: "100%", height: "100%", background: "#222" }} />
                    )}
                  </div>
                  <div className="blog-body">
                    <div className="blog-tags">
                      {(b.tags ?? []).map((t) => (
                        <span key={t} className="blog-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="blog-date">{b.date}</div>
                    <div className="blog-title">{b.title}</div>
                    <div className="blog-excerpt">
                      {b.content
                        ? b.content.length > 120
                          ? `${b.content.slice(0, 120)}...`
                          : b.content
                        : ""}
                    </div>
                    <div className="blog-read-more">
                      Read Article <span>→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
