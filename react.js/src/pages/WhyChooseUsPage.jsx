import { useEffect } from "react";
import { Link } from "react-router-dom";

// Brand Color Palette with Soft Teal Accent (Charcoal completely removed)
const WARM_IVORY = "#FAF9F6";
const SOFT_CREAM = "#F6F1E8";
const CHAMPAGNE_GOLD = "#D4AF37";
const SOFT_TEAL = "#A9C5C5";
const SOFT_TEAL_DARK = "#7fa1a1";
const DARK_SLATE = "#58554b";
const DARK_SURFACE = "#46433b";
const DARK_CARD = "#3c3a33";
const TEXT_DARK = "#161a19";
const TEXT_MUTED = "#525e5b";

// Architectural Photography
const HERO_IMG =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80";
const APPROACH_IMAGES = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80", // Vastu / Planning
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80", // Numerology / Proportions
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=80", // Date of birth / Sanctuary
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80", // Interior Design
];

// Section 2: Four Specialised Approach Items
const SPECIALISED_APPROACH = [
  {
    num: "01",
    title: "Vastu-Based Architectural Planning",
    desc: "We incorporate Vastu principles into architectural and residential space planning, considering directions, room placements, natural light and ventilation to create thoughtfully organised living environments.",
    tag: "Spatial Harmony & Orientation",
    image: APPROACH_IMAGES[0],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v18m9-9H3m15.364-6.364l-12.728 12.728M18.364 18.364L5.636 5.636"
        />
        <circle cx="12" cy="12" r="3" stroke="currentColor" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Numerology-Based Personalised Design",
    desc: "We offer personalised design consultations guided by individual numerological charts, incorporating client preferences and personal aspirations into the design approach.",
    tag: "Proportions & Alignment",
    image: APPROACH_IMAGES[1],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
        />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Date-of-Birth-Based Personalisation",
    desc: "We consider the client's date of birth as part of our personalised consultation process to develop design concepts that reflect their individual preferences and aspirations.",
    tag: "Personalised Consultation",
    image: APPROACH_IMAGES[2],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z"
        />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Personalised Interior Design",
    desc: "From living rooms and bedrooms to kitchens and complete residential interiors, we create customised spaces that balance aesthetics, comfort and functionality.",
    tag: "Bespoke Interiors & Living",
    image: APPROACH_IMAGES[3],
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    ),
  },
];

// Section 3: Eight Feature Cards
const FEATURE_CARDS = [
  {
    num: "01",
    title: "Personalised Design Approach",
    desc: "Every residence is tailored to individual lifestyles, unique routines, and personal family aspirations rather than generic blueprints.",
  },
  {
    num: "02",
    title: "Vastu-Inspired Space Planning",
    desc: "Respectful application of spatial orientations, cosmic directional harmony, and natural wind and light flow.",
  },
  {
    num: "03",
    title: "Numerology-Based Consultation",
    desc: "Incorporating personal numerical alignment to create spaces that feel deeply resonant, balanced, and empowering.",
  },
  {
    num: "04",
    title: "Creative Architectural Solutions",
    desc: "Fusing innovative modern forms with structural ingenuity to deliver spaces that are visually stunning and practical.",
  },
  {
    num: "05",
    title: "Functional Space Utilisation",
    desc: "Maximizing every square foot with seamless circulation, intuitive room transitions, and purposeful layout organization.",
  },
  {
    num: "06",
    title: "Aesthetic Interior Concepts",
    desc: "Curated textures, bespoke lighting fixtures, luxury finishes, and harmonic color schemes tailored to your taste.",
  },
  {
    num: "07",
    title: "Client-Centred Approach",
    desc: "Dedicated personal consultations where your preferences, feedback, and long-term comfort guide the creative dialogue.",
  },
  {
    num: "08",
    title: "Attention to Detail",
    desc: "Rigorous standards in craftsmanship, technical precision, material selection, and finishing execution.",
  },
];

const styles = `
.wcu-page {
  background: ${WARM_IVORY};
  color: ${TEXT_DARK};
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow-x: hidden;
}

/* Hero Section */
.wcu-hero {
  position: relative;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8.5rem 2rem 5.5rem;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  text-align: center;
  color: #ffffff;
}
.wcu-hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.65) 85%),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.75) 100%);
  z-index: 1;
}
.wcu-hero-content {
  position: relative;
  z-index: 2;
  max-width: 880px;
  margin: 0 auto;
}
.wcu-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.76rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${SOFT_TEAL};
  font-weight: 600;
  margin-bottom: 1.5rem;
  padding: 0.45rem 1.4rem;
  border: 1px solid rgba(169, 197, 197, 0.4);
  border-radius: 999px;
  background: rgba(169, 197, 197, 0.08);
  backdrop-filter: blur(8px);
}
.wcu-hero-eyebrow span {
  color: ${CHAMPAGNE_GOLD};
}
.wcu-hero-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.4rem, 4.8vw, 4.2rem);
  font-weight: 500;
  line-height: 1.18;
  color: #ffffff;
  margin-bottom: 1.5rem;
}
.wcu-hero-title em {
  font-style: italic;
  color: ${CHAMPAGNE_GOLD};
}
.wcu-hero-title .teal-word {
  color: ${SOFT_TEAL};
}
.wcu-hero-intro {
  font-size: 1.08rem;
  line-height: 1.85;
  color: rgba(250, 249, 246, 0.88);
  max-width: 780px;
  margin: 0 auto 2.75rem;
  font-weight: 300;
}
.wcu-hero-ctas {
  display: flex;
  gap: 1.25rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

/* Custom Buttons with Soft Teal Accent */
.wcu-btn-gold {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${CHAMPAGNE_GOLD};
  color: ${DARK_SLATE};
  font-weight: 600;
  font-size: 0.82rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 0.95rem 2.4rem;
  border-radius: 2px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.28);
  border: 1px solid ${CHAMPAGNE_GOLD};
}
.wcu-btn-gold:hover {
  background: #E5C358;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(212, 175, 55, 0.4);
}

.wcu-btn-teal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${SOFT_TEAL};
  color: ${DARK_SLATE};
  font-weight: 600;
  font-size: 0.82rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 0.95rem 2.4rem;
  border-radius: 2px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(169, 197, 197, 0.25);
  border: 1px solid ${SOFT_TEAL};
}
.wcu-btn-teal:hover {
  background: #C4DDDD;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(169, 197, 197, 0.45);
}

.wcu-btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: #ffffff;
  font-weight: 500;
  font-size: 0.82rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 0.95rem 2.4rem;
  border-radius: 2px;
  text-decoration: none;
  border: 1px solid rgba(169, 197, 197, 0.45);
  transition: all 0.3s ease;
}
.wcu-btn-outline:hover {
  border-color: ${SOFT_TEAL};
  color: ${SOFT_TEAL};
  background: rgba(169, 197, 197, 0.12);
  transform: translateY(-2px);
}

/* Section Header Shared */
.wcu-section-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 3.5rem;
}
.wcu-section-label {
  display: inline-block;
  font-size: 0.74rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${SOFT_TEAL_DARK};
  font-weight: 600;
  margin-bottom: 0.75rem;
}
.wcu-section-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.1rem, 3.8vw, 3.1rem);
  font-weight: 500;
  line-height: 1.22;
  color: ${TEXT_DARK};
}
.wcu-section-sub {
  font-size: 0.98rem;
  color: ${TEXT_MUTED};
  line-height: 1.75;
  margin-top: 0.85rem;
}

/* 2. Specialised Approach Grid */
.wcu-approach-sec {
  padding: 7rem 2rem;
  background: ${SOFT_CREAM};
  border-top: 1px solid rgba(169, 197, 197, 0.35);
}
.wcu-approach-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.75rem;
}
.wcu-approach-card {
  background: #ffffff;
  border: 1px solid rgba(169, 197, 197, 0.3);
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}
.wcu-approach-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 45px rgba(169, 197, 197, 0.22);
  border-color: ${SOFT_TEAL};
}
.wcu-approach-img-wrap {
  position: relative;
  width: 100%;
  height: 290px;
  overflow: hidden;
  background: ${DARK_SURFACE};
}
.wcu-approach-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s ease;
  display: block;
}
.wcu-approach-card:hover .wcu-approach-img-wrap img {
  transform: scale(1.05);
}
.wcu-approach-tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(13, 16, 15, 0.88);
  color: ${SOFT_TEAL};
  font-size: 0.68rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 600;
  padding: 0.35rem 0.85rem;
  border-radius: 2px;
  backdrop-filter: blur(6px);
  border: 1px solid rgba(169, 197, 197, 0.35);
}
.wcu-approach-num {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(250, 249, 246, 0.95);
  color: ${TEXT_DARK};
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  border: 1px solid ${SOFT_TEAL};
}
.wcu-approach-body {
  padding: 2.25rem 2rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.wcu-approach-icon-wrap {
  width: 46px;
  height: 46px;
  border-radius: 4px;
  background: rgba(169, 197, 197, 0.16);
  color: ${SOFT_TEAL_DARK};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  padding: 10px;
  border: 1px solid rgba(169, 197, 197, 0.4);
}
.wcu-approach-card h3 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.45rem;
  color: ${TEXT_DARK};
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 1rem;
}
.wcu-approach-card p {
  color: ${TEXT_MUTED};
  font-size: 0.94rem;
  line-height: 1.75;
}

/* 3. Why Choose Cards Section */
.wcu-features-sec {
  padding: 7.5rem 2rem;
  background: ${DARK_SLATE};
  color: #ffffff;
  position: relative;
}
.wcu-features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.75rem;
  margin-top: 3.5rem;
}
.wcu-feat-card {
  background: ${DARK_CARD};
  border: 1px solid rgba(169, 197, 197, 0.12);
  border-radius: 6px;
  padding: 2.2rem 1.75rem;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
  position: relative;
}
.wcu-feat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
  transition: background 0.3s ease;
}
.wcu-feat-card:hover {
  transform: translateY(-5px);
  border-color: ${SOFT_TEAL};
  background: #47443c;
  box-shadow: 0 16px 36px rgba(0,0,0,0.45);
}
.wcu-feat-card:hover::before {
  background: linear-gradient(90deg, ${SOFT_TEAL}, ${CHAMPAGNE_GOLD});
}
.wcu-feat-num {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  color: ${SOFT_TEAL};
  font-weight: 600;
  margin-bottom: 1.25rem;
  opacity: 0.9;
}
.wcu-feat-card h4 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.2rem;
  color: #ffffff;
  font-weight: 500;
  line-height: 1.35;
  margin-bottom: 0.85rem;
}
.wcu-feat-card p {
  color: rgba(250, 249, 246, 0.68);
  font-size: 0.88rem;
  line-height: 1.7;
}

/* Philosophy Banner */
.wcu-philosophy-strip {
  padding: 5rem 2rem;
  background: ${WARM_IVORY};
  border-bottom: 1px solid rgba(169, 197, 197, 0.25);
}
.wcu-phil-box {
  max-width: 960px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid rgba(169, 197, 197, 0.35);
  border-left: 6px solid ${SOFT_TEAL};
  border-radius: 4px;
  padding: 2.75rem 3rem;
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.04);
}
.wcu-phil-quote {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.45rem;
  font-style: italic;
  color: ${TEXT_DARK};
  line-height: 1.65;
  margin-bottom: 1.25rem;
}
.wcu-phil-caption {
  font-size: 0.88rem;
  color: ${TEXT_MUTED};
  line-height: 1.65;
}

/* 5. Bottom Call to Action Section */
.wcu-cta-sec {
  padding: 7rem 2rem;
  background: linear-gradient(150deg, #46433b 0%, ${DARK_SLATE} 55%, #3c3a33 100%);
  color: #ffffff;
  text-align: center;
  position: relative;
  border-top: 1px solid rgba(169, 197, 197, 0.3);
}
.wcu-cta-wrap {
  max-width: 760px;
  margin: 0 auto;
}
.wcu-cta-label {
  display: inline-block;
  font-size: 0.74rem;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${SOFT_TEAL};
  font-weight: 600;
  margin-bottom: 1rem;
}
.wcu-cta-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.3rem, 4.2vw, 3.4rem);
  font-weight: 500;
  line-height: 1.2;
  margin-bottom: 1.35rem;
  color: #ffffff;
}
.wcu-cta-desc {
  font-size: 1.08rem;
  line-height: 1.8;
  color: rgba(250, 249, 246, 0.82);
  margin-bottom: 2.5rem;
  font-weight: 300;
}
.wcu-cta-btns {
  display: flex;
  gap: 1.25rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .wcu-features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .wcu-approach-grid {
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .wcu-hero {
    padding: 7.5rem 1.5rem 4rem;
    min-height: auto;
  }
  .wcu-approach-grid {
    grid-template-columns: 1fr;
  }
  .wcu-features-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  .wcu-approach-img-wrap {
    height: 230px;
  }
  .wcu-phil-box {
    padding: 2rem 1.5rem;
  }
  .wcu-hero-ctas, .wcu-cta-btns {
    flex-direction: column;
    align-items: stretch;
  }
  .wcu-hero-ctas a, .wcu-cta-btns a {
    text-align: center;
    width: 100%;
  }
}
`;

export default function WhyChooseUsPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title =
      "WHY CHOOSE HORIZON STUDIO? | Architecture & Personalised Design";

    let metaDesc = document.querySelector('meta[name="description"]');
    let prevMetaDesc = "";
    if (metaDesc) {
      prevMetaDesc = metaDesc.getAttribute("content") || "";
      metaDesc.setAttribute(
        "content",
        "Discover why HORIZON STUDIO is the right choice for personalised residential spaces guided by date of birth, individual numerological charts, and Vastu principles.",
      );
    } else {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      metaDesc.content =
        "Discover why HORIZON STUDIO is the right choice for personalised residential spaces guided by date of birth, individual numerological charts, and Vastu principles.";
      document.head.appendChild(metaDesc);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevMetaDesc) {
        metaDesc.setAttribute("content", prevMetaDesc);
      }
    };
  }, []);

  return (
    <div className="wcu-page">
      <style>{styles}</style>

      {/* 1. PAGE TITLE & HERO */}
      <header
        className="wcu-hero"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <div className="wcu-hero-overlay" />
        <div className="container wcu-hero-content">
          <span className="wcu-hero-eyebrow">
            <span>◆</span> WHY CHOOSE HORIZON STUDIO?
          </span>
          <h1 className="wcu-hero-title">
            Designing Spaces That <em>Align With You.</em>
          </h1>
          <p className="wcu-hero-intro">
            At HORIZON STUDIO, we go beyond conventional design by creating
            personalised residential spaces guided by your date of birth,
            individual numerological chart and Vastu principles. Each design is
            thoughtfully customised to align spatial planning, personal
            aspirations and harmonious living, making your home truly unique.
          </p>
          <div className="wcu-hero-ctas">
            <Link to="/contact?type=consultation" className="wcu-btn-gold">
              Book a Consultation
            </Link>
            <Link to="/contact" className="wcu-btn-teal">
              Contact Us
            </Link>
          </div>
        </div>
      </header>

      {/* PHILOSOPHY INTRO STRIP */}
      <div className="wcu-philosophy-strip">
        <div className="container">
          <div className="wcu-phil-box">
            <p className="wcu-phil-quote">
              "Architecture should not merely shelter the body—it must resonate
              with the identity, life path, and aspirations of those who dwell
              within."
            </p>
            <p className="wcu-phil-caption">
              Our unique design philosophy integrates personalized chronological
              insights, traditional orientation science, and cutting-edge civil
              engineering to craft homes with emotional depth and lasting
              quality.
            </p>
          </div>
        </div>
      </div>

      {/* 2. OUR SPECIALISED APPROACH */}
      <section className="wcu-approach-sec">
        <div className="container">
          <div className="wcu-section-header">
            <span className="wcu-section-label">
              SPECIALISED ARCHITECTURAL METHODOLOGY
            </span>
            <h2 className="wcu-section-title">Our Specialised Approach</h2>
            <p className="wcu-section-sub">
              Blending traditional wisdom with modern architectural excellence
              to craft sanctuaries tailored exclusively for you.
            </p>
          </div>

          <div className="wcu-approach-grid">
            {SPECIALISED_APPROACH.map((item) => (
              <article key={item.num} className="wcu-approach-card">
                <div className="wcu-approach-img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="wcu-approach-tag">{item.tag}</span>
                  <div className="wcu-approach-num">{item.num}</div>
                </div>
                <div className="wcu-approach-body">
                  <div className="wcu-approach-icon-wrap">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE HORIZON STUDIO? (8 FEATURE CARDS) */}
      <section className="wcu-features-sec">
        <div className="container">
          <div className="wcu-section-header">
            <span className="wcu-section-label" style={{ color: SOFT_TEAL }}>
              THE HORIZON ADVANTAGE
            </span>
            <h2 className="wcu-section-title" style={{ color: "#ffffff" }}>
              Why Choose HORIZON STUDIO?
            </h2>
            <p
              className="wcu-section-sub"
              style={{ color: "rgba(250, 249, 246, 0.72)" }}
            >
              The eight defining principles that elevate our projects from
              ordinary buildings to bespoke living sanctuaries.
            </p>
          </div>

          <div className="wcu-features-grid">
            {FEATURE_CARDS.map((card) => (
              <div key={card.num} className="wcu-feat-card">
                <div className="wcu-feat-num">{card.num}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION SECTION */}
      <section className="wcu-cta-sec">
        <div className="container wcu-cta-wrap">
          <span className="wcu-cta-label">START YOUR JOURNEY</span>
          <h2 className="wcu-cta-title">
            Your Home. Your Vision. Your Harmony.
          </h2>
          <p className="wcu-cta-desc">
            Let us create a thoughtfully designed space that reflects your
            lifestyle, aspirations and personal preferences.
          </p>

          <div className="wcu-cta-btns">
            <Link to="/contact?type=consultation" className="wcu-btn-gold">
              Book a Consultation
            </Link>
            <Link to="/contact" className="wcu-btn-teal">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
