import { Link, useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import AboutSection from "./AboutSection.jsx";

export default function AboutPage() {
  const { data } = useOutletContext();

  return (
    <>
      <PageHero
        variant="warm"
        label="Who we are"
        title="Built on trust,"
        titleEm="driven by detail"
        subtitle="Our story, values, and the team culture that shapes every project we take on across Pune and beyond."
      />
      <AboutSection about={data.about} />
      <div style={{ textAlign: "center", padding: "0 1.5rem 5rem", background: "#ffffff" }}>
        <Link to="/why-choose-us" className="btn-primary" style={{ display: "inline-block", textDecoration: "none" }}>
          Discover Why Choose Us →
        </Link>
      </div>
    </>
  );
}
