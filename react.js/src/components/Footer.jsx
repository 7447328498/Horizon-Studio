import { Link } from "react-router-dom";

export default function Footer({ contact }) {
  const phone = contact?.phone || "8010790030";
  const firstPhone = String(phone || "")
    .split(/[/,|]/)[0]
    .trim();
  const numericPhone = firstPhone
    ? firstPhone.replace(/\D/g, "")
    : "8010790030";
  const email = contact?.email || "horizonstudio369@gmail.com";
  const address =
    contact?.address ||
    "Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048";
  const mapLink =
    contact?.mapLink && !String(contact.mapLink).includes("/maps/embed")
      ? contact.mapLink
      : "https://maps.google.com/?q=Kondhwa+BK,+Pune";

  return (
    <>
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/logo-light.png"
                alt="HorizonStudio"
                style={{
                  height: "52px",
                  width: "auto",
                  display: "block",
                  marginBottom: "1.25rem",
                }}
              />
            </div>
            <p className="footer-desc">
              Passionate about construction with a strict "No Compromise" culture.
              Pune's premier project management consultancy delivering turnkey
              excellence across residential, commercial, and industrial
              developments.
            </p>

            <div className="footer-social-links">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/91${numericPhone}?text=Hello%20HorizonStudio`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="footer-social-btn"
                aria-label="Email Us"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>

              {/* Phone */}
              <a
                href={`tel:+91${numericPhone}`}
                className="footer-social-btn"
                aria-label="Call Us"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
                </svg>
              </a>

              {/* Location */}
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Google Maps Location"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {[
              "Feasibility Study",
              "Design & Coordination",
              "Estimation & Costing",
              "Construction Mgmt",
              "Quality Control",
            ].map((s) => (
              <Link key={s} to="/services">
                {s}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Segments</h4>
            {["Residential", "Commercial", "Row Houses", "Industrial Plant"].map(
              (s) => (
                <Link key={s} to="/projects">
                  {s}
                </Link>
              ),
            )}
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <a href={`tel:+91${numericPhone}`}>📞 +91 {phone}</a>
            <a href={`mailto:${email}`}>✉️ {email}</a>
            <a href={mapLink} target="_blank" rel="noopener noreferrer">
              📍 {address}
            </a>
          </div>
        </div>
      </footer>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>Copyright © 2026 HorizonStudio. All Rights Reserved | Powered By HorizonStudio</p>
          <p>Passionate about construction with "No Compromise" Culture</p>
        </div>
      </div>
    </>
  );
}
