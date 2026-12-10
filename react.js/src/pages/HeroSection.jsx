import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const GOLD = "#C9A84C";

const FALLBACK_SLIDES = [
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80",
];

const styles = `
.hero {
  height: 100vh;
  min-height: 640px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: #111111;
  padding: 0 1.5rem;
}
.hero-slides {
  position: absolute;
  inset: 0;
}
.hero-slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transform: scale(1.05);
  transition: opacity 1.4s ease-in-out, transform 8s ease-out;
  pointer-events: none;
}
.hero-slide.is-active {
  opacity: 0.85;
  transform: scale(1);
}
@media (prefers-reduced-motion: reduce) {
  .hero-slide { transition: opacity 0.01ms; transform: none; }
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.6) 100%),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.65) 100%);
  z-index: 1;
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 0 auto;
  padding-top: 2rem;
}
.hero-label {
  font-size: 0.75rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${GOLD};
  margin-bottom: 1.5rem;
  font-weight: 600;
  display: inline-block;
}
.hero-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.8rem, 6.5vw, 5.5rem);
  line-height: 1.08;
  color: #fff;
  font-weight: 400;
  letter-spacing: -1px;
}
.hero-title em {
  font-style: italic;
  color: ${GOLD};
  font-weight: 400;
}
.hero-tagline {
  font-size: clamp(0.85rem, 1.8vw, 1.1rem);
  color: rgba(255,255,255,0.75);
  margin: 1.75rem auto 2.75rem;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  font-weight: 300;
  max-width: 650px;
}
.hero-btns {
  display: flex;
  gap: 1.25rem;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-slider-ui {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.hero-slider-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(201,168,76,0.6);
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.hero-slider-dot.is-on {
  background: ${GOLD};
  border-color: ${GOLD};
  transform: scale(1.3);
  box-shadow: 0 0 10px rgba(201,168,76,0.8);
}
.hero-slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(201,168,76,0.35);
  background: rgba(10,10,10,0.5);
  color: ${GOLD};
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  transition: all 0.25s;
}
.hero-slider-arrow:hover {
  background: rgba(201,168,76,0.2);
  border-color: ${GOLD};
  transform: translateY(-50%) scale(1.08);
}
.hero-slider-arrow.prev { left: 1.5rem; }
.hero-slider-arrow.next { right: 1.5rem; }

.stats-bar {
  background: #58554b;
  padding: 2.75rem 2rem;
  border-top: 1px solid rgba(201,168,76,0.35);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.stats-bar-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
.stat-item {
  text-align: center;
  padding: 0.5rem 1rem;
  border-right: 1px solid rgba(255,255,255,0.12);
}
.stat-item:last-child {
  border-right: none;
}
@media (max-width: 768px) {
  .stats-bar { padding: 2rem 1.5rem; }
  .stats-bar-container { grid-template-columns: 1fr; gap: 1.5rem; }
  .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 1.25rem; }
  .stat-item:last-child { border-bottom: none; padding-bottom: 0; }
}
.stat-num {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.2rem, 3.5vw, 3rem);
  color: ${GOLD};
  font-weight: 700;
  line-height: 1.1;
}
.stat-label {
  font-size: 0.75rem;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.6);
  margin-top: 0.5rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .hero { min-height: 560px; padding-top: 4rem; }
  .hero-btns { flex-direction: column; width: 100%; max-width: 300px; margin: 0 auto; }
  .hero-btns button { width: 100%; }
  .stats-bar { grid-template-columns: 1fr; padding: 2rem 1.5rem; gap: 1.5rem; }
  .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 1.25rem; }
  .stat-item:last-child { border-bottom: none; }
  .hero-slider-arrow { width: 40px; height: 40px; font-size: 1.2rem; }
  .hero-slider-arrow.prev { left: 0.5rem; }
  .hero-slider-arrow.next { right: 0.5rem; }
}
`;

function HeroBackdropSlider({ slides }) {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (delta) => {
      setIndex((i) => {
        const n = slides.length;
        if (n === 0) return 0;
        return (i + delta + n) % n;
      });
    },
    [slides.length]
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => go(1), 6500);
    return () => clearInterval(id);
  }, [slides.length, go]);

  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((url, i) => (
          <div
            key={`${url}-${i}`}
            className={`hero-slide${i === index ? " is-active" : ""}`}
            style={{ backgroundImage: `url('${url}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay" />

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="hero-slider-arrow prev"
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className="hero-slider-arrow next"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            ›
          </button>
          <div className="hero-slider-ui" role="tablist" aria-label="Hero image slides">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`hero-slider-dot${i === index ? " is-on" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Slide ${i + 1} of ${slides.length}`}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function HeroSection({ hero }) {
  const navigate = useNavigate();
  const location = useLocation();
  const slides = useMemo(() => {
    const urls = Array.isArray(hero?.slideUrls) ? hero.slideUrls : [];
    const cleaned = urls.map((u) => (typeof u === "string" ? u.trim() : "")).filter(Boolean);
    return cleaned.length ? cleaned : FALLBACK_SLIDES;
  }, [hero]);

  const slideKey = slides.join("|");
  const title = hero?.title || "Building Dreams,";
  const subtitle = hero?.subtitle || "Crafting Legacies";
  const tagline = hero?.tagline || "Pune's Premier Project Management Consultancy";

  return (
    <>
      <style>{styles}</style>

      <section id="home" className="hero" aria-roledescription="carousel">
        <HeroBackdropSlider key={slideKey} slides={slides} />

        <div className="hero-content">
          <div className="hero-label">Project Management Consultancy</div>
          <h1 className="hero-title">
            {title}
            <br />
            <em>{subtitle}</em>
          </h1>
          <p className="hero-tagline">{tagline}</p>
          <div className="hero-btns">
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                if (location.pathname === "/") scrollToSection("projects");
                else navigate("/projects");
              }}
            >
              View Portfolio
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                if (location.pathname === "/") scrollToSection("contact");
                else navigate("/contact");
              }}
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="container stats-bar-container">
          <div className="stat-item">
            <div className="stat-num">50+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">2.50L+</div>
            <div className="stat-label">Sq.Ft Managed</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">100%</div>
            <div className="stat-label">No Compromise Culture</div>
          </div>
        </div>
      </div>
    </>
  );
}
