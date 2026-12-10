import { Link } from "react-router-dom";

// Brand Color Palette with Soft Teal Accent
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
const APPROACH_IMAGES = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80", // Vastu / Planning
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80", // Numerology / Proportions
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=80", // Date of birth / Sanctuary
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80", // Interior Design
];

// Four Specialised Approach Items
const SPECIALISED_APPROACH = [
  {
    num: "01",
    title: "Vastu-Based Architectural Planning",
    desc: "We incorporate Vastu principles into architectural and residential space planning, considering directions, room placements, natural light and ventilation to create thoughtfully organised living environments.",
    tag: "Spatial Harmony & Orientation",
    image: APPROACH_IMAGES[0],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3m15.364-6.364l-12.728 12.728M18.364 18.364L5.636 5.636" />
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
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
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
];

// Eight Feature Cards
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

export default function WhyChooseUsSection() {
  return (
    <section className="wcu-home-section" id="why-choose-us">
      {/* 1. SECTION INTRO / PHILOSOPHY BANNER */}
      <div style={{ background: WARM_IVORY, padding: "5rem 2rem 3rem" }}>
        <div className="container">
          <div className="wcu-section-header" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.74rem",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: SOFT_TEAL_DARK,
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              WHY CHOOSE HORIZON STUDIO?
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2.1rem, 3.8vw, 3.1rem)",
                fontWeight: 500,
                lineHeight: 1.22,
                color: TEXT_DARK,
                marginBottom: "1rem",
              }}
            >
              Designing Spaces That <em style={{ fontStyle: "italic", color: CHAMPAGNE_GOLD }}>Align With You.</em>
            </h2>
            <p
              style={{
                fontSize: "1rem",
                color: TEXT_MUTED,
                lineHeight: 1.8,
                maxWidth: "760px",
                margin: "0 auto 2.5rem",
              }}
            >
              At HORIZON STUDIO, we go beyond conventional design by creating personalised residential spaces guided by your date of birth, individual numerological chart and Vastu principles. Each design is thoughtfully customised to align spatial planning, personal aspirations and harmonious living.
            </p>
          </div>
        </div>
      </div>

      {/* 2. FOUR APPROACH CARDS */}
      <div style={{ background: SOFT_CREAM, padding: "4rem 2rem 5.5rem", borderTop: "1px solid rgba(169, 197, 197, 0.35)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2.25rem",
            }}
          >
            {SPECIALISED_APPROACH.map((item) => (
              <article
                key={item.num}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(169, 197, 197, 0.3)",
                  borderRadius: "6px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, border-color 0.3s ease",
                }}
              >
                <div style={{ position: "relative", width: "100%", height: "220px", overflow: "hidden", background: DARK_SURFACE }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "0.85rem",
                      left: "0.85rem",
                      background: "rgba(13, 16, 15, 0.88)",
                      color: SOFT_TEAL,
                      fontSize: "0.68rem",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      fontWeight: 600,
                      padding: "0.35rem 0.75rem",
                      borderRadius: "2px",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(169, 197, 197, 0.35)",
                    }}
                  >
                    {item.tag}
                  </span>
                  <div
                    style={{
                      position: "absolute",
                      top: "0.85rem",
                      right: "0.85rem",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "rgba(250, 249, 246, 0.95)",
                      color: TEXT_DARK,
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `1px solid ${SOFT_TEAL}`,
                    }}
                  >
                    {item.num}
                  </div>
                </div>

                <div style={{ padding: "1.75rem 1.6rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "4px",
                      background: "rgba(169, 197, 197, 0.16)",
                      color: SOFT_TEAL_DARK,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                      padding: "9px",
                      border: "1px solid rgba(169, 197, 197, 0.4)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: "1.25rem",
                      color: TEXT_DARK,
                      fontWeight: 600,
                      lineHeight: 1.3,
                      marginBottom: "0.75rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: TEXT_MUTED, fontSize: "0.9rem", lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* 3. EIGHT ADVANTAGE CARDS */}
      <div style={{ background: DARK_SLATE, color: "#ffffff", padding: "5.5rem 2rem" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 3.5rem" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "0.74rem",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: SOFT_TEAL,
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              THE HORIZON ADVANTAGE
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(2rem, 3.6vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.2,
                color: "#ffffff",
                marginBottom: "0.85rem",
              }}
            >
              Why Choose HORIZON STUDIO?
            </h2>
            <p style={{ color: "rgba(250, 249, 246, 0.72)", fontSize: "0.96rem", lineHeight: 1.75 }}>
              The eight defining principles that elevate our projects from ordinary buildings to bespoke living sanctuaries.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.num}
                style={{
                  background: DARK_CARD,
                  border: "1px solid rgba(169, 197, 197, 0.16)",
                  borderRadius: "6px",
                  padding: "2rem 1.6rem",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  transition: "transform 0.3s ease, border-color 0.3s ease",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.2rem",
                    color: SOFT_TEAL,
                    fontWeight: 600,
                    marginBottom: "1rem",
                  }}
                >
                  {card.num}
                </div>
                <h4
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "1.15rem",
                    color: "#ffffff",
                    fontWeight: 500,
                    marginBottom: "0.65rem",
                    lineHeight: 1.35,
                  }}
                >
                  {card.title}
                </h4>
                <p style={{ color: "rgba(250, 249, 246, 0.7)", fontSize: "0.86rem", lineHeight: 1.65 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <Link
              to="/why-choose-us"
              className="btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
              }}
            >
              Explore Full Why Choose Us Page →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
