import React from "react";
import { useNavigate, useParams, useOutletContext } from "react-router-dom";

const GOLD = "#C9A84C";

const styles = `
.blog-detail-wrapper {
  background: #58554b;
  min-height: 80vh;
  padding: 8rem 2rem 6rem;
  color: #fff;
}
.blog-detail-container {
  max-width: 820px;
  margin: 0 auto;
}
.blog-back-btn {
  background: transparent;
  border: 1px solid rgba(201,168,76,0.5);
  color: ${GOLD};
  padding: 0.6rem 1.4rem;
  border-radius: 3px;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.25s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
}
.blog-back-btn:hover {
  background: ${GOLD};
  color: #000;
  border-color: ${GOLD};
}
.blog-detail-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 500;
  line-height: 1.25;
  color: #fff;
  margin-bottom: 1.5rem;
}
.blog-detail-meta {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  flex-wrap: wrap;
}
.blog-detail-date {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.5);
}
.blog-detail-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.blog-detail-tag {
  font-size: 0.65rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${GOLD};
  border: 1px solid rgba(201,168,76,0.3);
  padding: 0.25rem 0.75rem;
  border-radius: 2px;
}
.blog-detail-image {
  width: 100%;
  max-height: 480px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 2.5rem;
  border: 1px solid rgba(255,255,255,0.08);
}
.blog-detail-content {
  font-size: 1.12rem;
  line-height: 1.9;
  color: rgba(255,255,255,0.85);
  font-weight: 300;
}
.blog-detail-content p {
  margin-bottom: 1.5rem;
}

@media (max-width: 768px) {
  .blog-detail-wrapper { padding: 6.5rem 1.5rem 4rem; }
  .blog-detail-image { max-height: 280px; margin-bottom: 1.75rem; }
  .blog-detail-content { font-size: 1rem; line-height: 1.8; }
}
`;

export default function BlogDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useOutletContext();
  const blogs = data?.blogs ?? [];

  const blog = blogs.find((b) => String(b.id) === String(id));

  if (!blog) {
    return (
      <div className="blog-detail-wrapper">
        <style>{styles}</style>
        <div className="blog-detail-container" style={{ textAlign: "center", padding: "4rem 0" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: GOLD, marginBottom: "1rem" }}>
            Article Not Found
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "2rem" }}>
            The article you are looking for does not exist or has been moved.
          </p>
          <button type="button" className="blog-back-btn" onClick={() => navigate("/blog")}>
            ← Back to All Articles
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-wrapper">
      <style>{styles}</style>
      <div className="blog-detail-container">
        <button type="button" className="blog-back-btn" onClick={() => navigate("/blog")}>
          ← Back to Articles
        </button>

        <h1 className="blog-detail-title">{blog.title}</h1>

        <div className="blog-detail-meta">
          <span className="blog-detail-date">{blog.date}</span>
          <div className="blog-detail-tags">
            {(blog.tags ?? []).map((tag) => (
              <span key={tag} className="blog-detail-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {blog.image && (
          <img src={blog.image} alt={blog.title} className="blog-detail-image" loading="lazy" />
        )}

        <div className="blog-detail-content">
          <p>{blog.content}</p>
        </div>
      </div>
    </div>
  );
}
