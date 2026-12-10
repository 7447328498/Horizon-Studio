import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { initialData } from "./data/initialData.js";
import { api } from "./api.js";
import PublicLayout from "./layouts/PublicLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminPanel from "./admin/AdminPanel.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import WhyChooseUsPage from "./pages/WhyChooseUsPage.jsx";
import "./styles/global.css";
import "./styles/admin.css";

/**
 * Public site: `/`, `/about`, `/projects`, `/services`, `/blog`, `/blog/:id`, `/gallery`, `/contact`
 * Staff: `/admin` (login if needed, otherwise dashboard).
 */
function AdminEntry({ data, setData, initialSection = "dashboard" }) {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(() => !!localStorage.getItem("token"));

  useEffect(() => {
    const handleAuthExpired = () => {
      setAuthed(false);
    };
    window.addEventListener("auth:expired", handleAuthExpired);
    return () => window.removeEventListener("auth:expired", handleAuthExpired);
  }, []);

  const handleLoginSuccess = async () => {
    try {
      const inq = await api.getInquiries();
      if (Array.isArray(inq)) {
        setData((d) => ({ ...d, inquiries: inq }));
      }
    } catch (e) {
      console.warn("Could not load inquiries upon login", e);
    }
    setAuthed(true);
  };

  if (!authed) {
    return (
      <AdminLogin onLogin={handleLoginSuccess} onBack={() => navigate("/")} />
    );
  }
  return (
    <AdminPanel
      data={data}
      setData={setData}
      initialSection={initialSection}
      onExit={() => navigate("/", { replace: true })}
      onLogout={() => {
        localStorage.removeItem("token");
        localStorage.removeItem("sessionId");
        localStorage.removeItem("adminUsername");
        setAuthed(false);
        navigate("/", { replace: true });
      }}
    />
  );
}

function AppShell() {
  const navigate = useNavigate();
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const tokenExisted = !!localStorage.getItem("token");
        const [
          configRes,
          projectsRes,
          servicesRes,
          testimonialsRes,
          galleryRes,
          blogsRes,
          inquiriesRes,
        ] = await Promise.all([
          api.getConfig().catch(() => null),
          api.getProjects().catch(() => null),
          api.getServices().catch(() => null),
          api.getTestimonials().catch(() => null),
          api.getGallery().catch(() => null),
          api.getBlogs().catch(() => null),
          tokenExisted
            ? api.getInquiries().catch(() => null)
            : Promise.resolve(null),
        ]);

        if (tokenExisted && !localStorage.getItem("token")) {
          navigate("/", { replace: true });
        }

        const newHero = { ...initialData.hero };
        const newHomeVideo = { ...initialData.homeVideo };
        const newAbout = { ...initialData.about };
        const newContact = { ...initialData.contact };

        if (configRes) {
          Object.keys(configRes).forEach((rawKey) => {
            const key = rawKey.includes(".")
              ? rawKey
              : rawKey.replace(/^([a-zA-Z]+)_/, "$1.");
            if (key.startsWith("hero.")) {
              const field = key.slice("hero.".length);
              let val = configRes[rawKey];
              if (field === "slideUrls" && typeof val === "string") {
                try {
                  const parsed = JSON.parse(val);
                  val = Array.isArray(parsed)
                    ? parsed
                    : initialData.hero.slideUrls;
                } catch {
                  val = initialData.hero.slideUrls;
                }
                newHero[field] = val;
              } else {
                newHero[field] = val ?? "";
              }
            } else if (key.startsWith("homeVideo.")) {
              newHomeVideo[key.slice("homeVideo.".length)] =
                configRes[rawKey] ?? "";
            } else if (key.startsWith("about."))
              newAbout[key.split(".")[1]] = configRes[rawKey];
            else if (key.startsWith("contact."))
              newContact[key.split(".")[1]] = configRes[rawKey];
          });
        }

        setData({
          hero: newHero,
          homeVideo: newHomeVideo,
          about: newAbout,
          contact: newContact,
          projects: Array.isArray(projectsRes)
            ? projectsRes
            : initialData.projects,
          services: Array.isArray(servicesRes)
            ? servicesRes
            : initialData.services,
          testimonials: Array.isArray(testimonialsRes)
            ? testimonialsRes
            : initialData.testimonials,
          gallery: Array.isArray(galleryRes) ? galleryRes : initialData.gallery,
          blogs: Array.isArray(blogsRes) ? blogsRes : initialData.blogs,
          inquiries: Array.isArray(inquiriesRes)
            ? inquiriesRes
            : initialData.inquiries,
        });
      } catch (err) {
        console.error("Failed to load initial backend data", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [navigate]);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          height: "100vh",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#58554b",
          color: "#C9A84C",
        }}
      >
        <h2>Loading HorizonStudio...</h2>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<PublicLayout data={data} setData={setData} />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:id" element={<BlogDetail />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
      <Route
        path="/admin"
        element={<AdminEntry data={data} setData={setData} />}
      />
      <Route
        path="/admin/profile"
        element={
          <AdminEntry data={data} setData={setData} initialSection="profile" />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
