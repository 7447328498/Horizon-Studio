import { useState } from "react";
import Modal from "../components/Modal.jsx";
import { api } from "../api.js";

const CATEGORIES = ["Residential", "Commercial", "Industrial", "Interior"];
const STATUSES = ["Ongoing", "Completed"];

function ProjectModal({ editItem, onClose, onSave }) {
  const [form, setForm] = useState(
    editItem || {
      name: "", client: "", category: "Residential", status: "Ongoing",
      location: "", area: "", desc: "", imageUrl: "",
    }
  );
  const [file, setFile] = useState(null);
  const update = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  return (
    <Modal
      title={editItem ? "Edit Project" : "Add New Project"}
      onClose={onClose}
      onSave={() => onSave(form, file)}
    >
      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Project Name *</label>
          <input className="field-input" value={form.name} onChange={update("name")} />
        </div>
        <div className="field-group">
          <label className="field-label">Client</label>
          <input className="field-input" value={form.client} onChange={update("client")} />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Category</label>
          <select className="field-select" value={form.category} onChange={update("category")}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">Status</label>
          <select className="field-select" value={form.status} onChange={update("status")}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Location</label>
          <input className="field-input" value={form.location} onChange={update("location")} />
        </div>
        <div className="field-group">
          <label className="field-label">Area (sq.ft)</label>
          <input className="field-input" value={form.area} onChange={update("area")} />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Description</label>
        <textarea className="field-textarea" value={form.desc} onChange={update("desc")} />
      </div>

      <div className="field-group">
        <label className="field-label">Project Image (Optional File Upload)</label>
        <input
          type="file"
          accept="image/*"
          className="field-input"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {editItem && (
          <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "0.35rem" }}>
            Leave empty to keep existing image.
          </p>
        )}
      </div>

      {file ? (
        <div style={{ marginTop: "1rem" }}>
          <label className="field-label">New Image Preview</label>
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
          />
        </div>
      ) : form.imageUrl && form.imageUrl.trim() !== "" ? (
        <div style={{ marginTop: "1rem" }}>
          <label className="field-label">Current Image (Will Be Kept)</label>
          <img
            src={form.imageUrl}
            alt="preview"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px" }}
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
      ) : null}
    </Modal>
  );
}

export default function AdminProjects({ projects, setData }) {
  const [modal, setModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const openAdd  = () => { setEditItem(null); setModal(true); };
  const openEdit = (p)  => { setEditItem(p);   setModal(true); };
  const closeModal = () => { setModal(false); setEditItem(null); };

  const handleSave = async (form, file) => {
    if (!form.name) return;
    try {
      const payload = {
        name: form.name,
        client: form.client || "",
        category: form.category || "Residential",
        status: form.status || "Ongoing",
        location: form.location || "",
        area: form.area || "",
        description: form.desc || form.description || "",
        imageUrl: form.imageUrl || editItem?.imageUrl || "",
      };

      let savedProject;
      if (editItem) {
        try {
          savedProject = await api.updateProject(editItem.id, payload);
        } catch (updateErr) {
          console.warn("Update project fallback to create:", updateErr);
          savedProject = await api.createProject(payload).catch(() => ({
            ...payload,
            id: editItem.id,
          }));
        }
      } else {
        savedProject = await api.createProject(payload).catch(() => ({
          ...payload,
          id: Date.now(),
        }));
      }

      // If user selected a new image file, upload it
      if (file && savedProject && savedProject.id) {
        try {
          const uploadRes = await api.uploadProjectImage(savedProject.id, file);
          if (uploadRes && uploadRes.url) {
            savedProject.imageUrl = uploadRes.url;
            if (!savedProject.images) savedProject.images = [];
            savedProject.images = [uploadRes.url, ...savedProject.images];
          }
        } catch (uploadErr) {
          console.error("Upload image error:", uploadErr);
          alert("Image upload warning: " + (uploadErr.message || "Failed to upload image."));
        }
      } else {
        // No new image selected: preserve existing image!
        if (!savedProject.imageUrl && editItem?.imageUrl) {
          savedProject.imageUrl = editItem.imageUrl;
        }
      }

      setData((d) => ({
        ...d,
        projects: editItem
          ? d.projects.map((p) =>
              p.id === editItem.id || p.id === savedProject.id
                ? { ...p, ...savedProject, imageUrl: savedProject.imageUrl || p.imageUrl }
                : p
            )
          : [...d.projects, savedProject],
      }));
      closeModal();
    } catch (err) {
      alert("Error saving project: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await api.deleteProject(id);
    } catch (err) {
      console.warn("Backend delete warning:", err);
    }
    setData((d) => ({ ...d, projects: d.projects.filter((p) => p.id !== id) }));
  };

  const filtered = projects
    .filter((p) => filterCat === "All" || p.category === filterCat)
    .filter(
      (p) =>
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.location?.toLowerCase().includes(search.toLowerCase()) ||
        p.client?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <input
          className="field-input"
          style={{ flex: 1, minWidth: "200px" }}
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="field-select"
          style={{ width: "180px" }}
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
        >
          <option>All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="admin-section">
        <div className="admin-section-header">
          <h2>Projects ({filtered.length})</h2>
          <button className="add-btn" onClick={openAdd}>+ Add Project</button>
        </div>

        <table>
          <thead>
            <tr>
              <th style={{ width: "65px" }}>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Location</th>
              <th>Area</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", color: "#999", padding: "2.5rem" }}>
                  No projects yet. Click "+ Add Project" to create your first project.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const thumb = (p.imageUrl && p.imageUrl.trim()) || (p.images && p.images.length > 0 && p.images[0]);
                return (
                  <tr key={p.id}>
                    <td>
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={p.name}
                          style={{
                            width: "48px",
                            height: "36px",
                            objectFit: "cover",
                            borderRadius: "3px",
                            border: "1px solid rgba(0,0,0,0.1)",
                            display: "block",
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "48px",
                            height: "36px",
                            background: "#f0f0f0",
                            borderRadius: "3px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.65rem",
                            color: "#999",
                          }}
                        >
                          No img
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{p.name}</strong>
                      {p.client && (
                        <div style={{ fontSize: ".75rem", color: "#999" }}>{p.client}</div>
                      )}
                    </td>
                    <td><span className="badge badge-gray">{p.category}</span></td>
                    <td style={{ fontSize: ".8rem" }}>{p.location}</td>
                    <td style={{ fontSize: ".8rem" }}>{p.area}</td>
                    <td>
                      <span className={`badge ${p.status === "Completed" ? "badge-green" : "badge-gold"}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn" onClick={() => openEdit(p)}>Edit</button>
                      <button className="action-btn del" onClick={() => handleDelete(p.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <ProjectModal editItem={editItem} onClose={closeModal} onSave={handleSave} />
      )}
    </div>
  );
}
