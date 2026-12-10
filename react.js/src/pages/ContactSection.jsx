import { useState } from "react";
import { api } from "../api.js";

const GOLD = "#C9A84C";
const DARK = "#58554b";

const FALLBACK_MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15131.785317454271!2d73.83416045!3d18.5313337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf7bd117eb4b%3A0x67db2cc257216a69!2sShivajinagar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

const styles = `
.contact-section {
  background: #F5F0E8;
  padding: 6.5rem 4rem;
}
.contact-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 5rem;
  margin-top: 3.5rem;
}

.contact-info-wrap {
  display: flex;
  flex-direction: column;
}
.contact-intro {
  font-size: 0.95rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.ci-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.ci-item {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
}
.ci-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(201,168,76,0.15);
  color: #8B6914;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
  transition: all 0.25s;
}
.ci-item:hover .ci-icon-box {
  background: ${GOLD};
  color: #000;
  transform: scale(1.08);
}
.ci-title {
  font-size: 0.72rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #888;
  font-weight: 600;
  margin-bottom: 0.25rem;
}
.ci-text {
  font-size: 0.92rem;
  color: #222;
  line-height: 1.6;
  font-weight: 500;
}

.ci-badge-row {
  margin-top: 2rem;
  padding: 1.25rem 1.5rem;
  background: #fff;
  border: 1px solid rgba(201,168,76,0.3);
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 1rem;
}
.ci-badge-row span {
  font-size: 1.5rem;
}
.ci-badge-row p {
  font-size: 0.85rem;
  color: #555;
  line-height: 1.4;
}

/* Map Wrapper */
.map-container {
  margin-top: 2.25rem;
  width: 100%;
  height: 240px;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid rgba(0,0,0,0.08);
  box-shadow: 0 8px 24px rgba(0,0,0,0.04);
}
.map-container iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

/* Form */
.contact-form-wrapper {
  background: #ffffff;
  padding: 3rem 2.5rem;
  box-shadow: 0 16px 45px rgba(0,0,0,0.06);
  border-radius: 6px;
  border: 1px solid rgba(0,0,0,0.06);
}
.contact-form-wrapper h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  color: #111;
  margin-bottom: 0.5rem;
  font-weight: 500;
}
.contact-form-sub {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 2rem;
}
.contact-form-group {
  margin-bottom: 1.35rem;
}
.contact-form-group label {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5;
  color: #555;
  margin-bottom: 0.5rem;
}
.contact-form-group input,
.contact-form-group select,
.contact-form-group textarea {
  width: 100%;
  padding: 0.85rem 1.1rem;
  border: 1px solid rgba(0,0,0,0.15);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  background: #FAFAFA;
  outline: none;
  transition: all 0.25s ease;
  border-radius: 4px;
}
.contact-form-group input:focus,
.contact-form-group select:focus,
.contact-form-group textarea:focus {
  border-color: ${GOLD};
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(201,168,76,0.15);
}
.contact-form-group textarea {
  height: 120px;
  resize: vertical;
}
.contact-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
.contact-form-error {
  background: rgba(176, 0, 32, 0.08);
  border: 1px solid rgba(176, 0, 32, 0.2);
  color: #b00020;
  padding: 0.75rem 1rem;
  font-size: 0.82rem;
  border-radius: 4px;
  margin-bottom: 1.25rem;
}

.contact-success {
  padding: 3rem 2rem;
  text-align: center;
  background: ${DARK};
  color: #fff;
  border-radius: 6px;
  box-shadow: 0 16px 45px rgba(0,0,0,0.2);
}
.contact-success-icon {
  font-size: 2.75rem;
  margin-bottom: 1rem;
  line-height: 1;
}
.contact-success-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  color: ${GOLD};
  margin-bottom: 0.75rem;
}
.contact-success-sub {
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 380px;
  margin: 0 auto 2rem;
}

@media (max-width: 1024px) {
  .contact-grid { gap: 3rem; }
}

@media (max-width: 768px) {
  .contact-section { padding: 4rem 1.5rem; }
  .contact-grid { grid-template-columns: 1fr; gap: 3rem; margin-top: 2.5rem; }
  .contact-form-row { grid-template-columns: 1fr; }
  .contact-form-wrapper { padding: 2rem 1.5rem; }
}
`;

function mapEmbedSrc(mapLink, address) {
  const linkStr = String(mapLink || "").trim();
  if (linkStr.includes("/maps/embed")) return linkStr;
  const q = linkStr || address || "Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048";
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

export default function ContactSection({ contact, onNewInquiry }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Residential",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const phone = contact?.phone || "8010790030";
  const firstPhone = String(phone || "").split(/[/,|]/)[0].trim();
  const numericPhone = firstPhone ? firstPhone.replace(/\D/g, "") : "8010790030";
  const email = contact?.email || "horizonstudio369@gmail.com";
  const address = contact?.address || "Ground Floor, Annachi Krupa Niwas, Bholenath Chowk, Kondhwa BK, Pune 411048";
  const mapLink =
    contact?.mapLink && !String(contact.mapLink).includes("/maps/embed")
      ? contact.mapLink
      : "https://maps.google.com/?q=Kondhwa+BK,+Pune";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;

    const finalBudget = form.budget.trim() || "To be discussed";

    const combinedMessage = `[Type: ${form.projectType}] [Budget: ${finalBudget}] ${form.message}`;

    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await api.createInquiry({
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: combinedMessage,
      });

      if (onNewInquiry) {
        onNewInquiry({
          id: created?.id ?? Date.now(),
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: combinedMessage,
          date: new Date().toISOString().split("T")[0],
          contacted: false,
        });
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Could not submit inquiry. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{styles}</style>

      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">
            Start Your <em>Project Journey</em>
          </h2>
          <div className="section-divider" />

          <div className="contact-grid">
            {/* Left: Contact Info */}
            <div className="contact-info-wrap">
              <p className="contact-intro">
                Whether you are planning a high-rise residential development, a corporate IT park, or an industrial facility in Pune, our PMC engineers are ready to review your project scope and feasibility.
              </p>

              <div className="ci-list">
                <a href={`tel:+91${numericPhone}`} className="ci-item">
                  <div className="ci-icon-box">📞</div>
                  <div>
                    <div className="ci-title">Direct Line</div>
                    <div className="ci-text">+91 {phone}</div>
                  </div>
                </a>

                <a href={`mailto:${email}`} className="ci-item">
                  <div className="ci-icon-box">✉️</div>
                  <div>
                    <div className="ci-title">Official Email</div>
                    <div className="ci-text">{email}</div>
                  </div>
                </a>

                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ci-item"
                >
                  <div className="ci-icon-box">📍</div>
                  <div>
                    <div className="ci-title">Headquarters</div>
                    <div className="ci-text">{address}</div>
                  </div>
                </a>
              </div>

              <div className="ci-badge-row">
                <span aria-hidden="true">⏱️</span>
                <div>
                  <strong style={{ fontSize: "0.88rem", color: "#111", display: "block" }}>
                    Guaranteed 24-Hour Response
                  </strong>
                  <p>Our senior project consultants review every inquiry within one business day.</p>
                </div>
              </div>

              <div className="map-container">
                <iframe
                  title="HorizonStudio Pune Location Map"
                  src={mapEmbedSrc(contact?.mapLink, address)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Right: Form */}
            <div>
              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success-icon">✓</div>
                  <div className="contact-success-title">Inquiry Received</div>
                  <p className="contact-success-sub">
                    Thank you, <strong>{form.name}</strong>. Our project management director will review your requirements and reach out to you at <strong>{form.phone}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: "",
                        phone: "",
                        email: "",
                        projectType: "Residential",
                        budget: "",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="contact-form-wrapper">
                  <h3>Project Consultation Form</h3>
                  <p className="contact-form-sub">
                    Fill in the details below for a comprehensive initial project review.
                  </p>

                  {submitError && <div className="contact-form-error">{submitError}</div>}

                  <form onSubmit={handleSubmit}>
                    <div className="contact-form-row">
                      <div className="contact-form-group">
                        <label>Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </div>
                      <div className="contact-form-group">
                        <label>Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="contact-form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>

                    <div className="contact-form-row">
                      <div className="contact-form-group">
                        <label>Project Segment</label>
                        <select
                          value={form.projectType}
                          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                        >
                          <option value="Residential">Residential High-Rise / Towers</option>
                          <option value="Commercial">Commercial / IT Park</option>
                          <option value="Row Houses">Villas & Row Houses</option>
                          <option value="Industrial">Industrial & Warehousing</option>
                          <option value="Other">Other Turnkey Build</option>
                        </select>
                      </div>

                      <div className="contact-form-group">
                        <label>Estimated Budget</label>
                        <input
                          type="text"
                          placeholder="Enter budget"
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="contact-form-group">
                      <label>Project Scope & Requirements *</label>
                      <textarea
                        required
                        placeholder="Please describe project location, total built-up area (sq.ft), current stage (land, drawings, or in-progress), and key timelines..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary"
                      style={{ width: "100%", justifyContent: "center" }}
                      disabled={submitting}
                    >
                      {submitting ? "Sending Inquiry..." : "Submit Inquiry"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
