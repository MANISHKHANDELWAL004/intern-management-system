
import React, { useEffect, useState } from "react";
import api from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./MyProfile.css";
import useConfirmation from "../hooks/useConfirmation";

// ✅ Helper function - base64 ya uploads URL dono handle karta hai
const getImageUrl = (image) =>
  image?.startsWith('/uploads/') ? `http://localhost:8080${image}` : image;

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    skills: "",
    dob: "",
    image: "",
  });
  const { confirmation, confirm, closeConfirmation } = useConfirmation();

  const getInitials = (name) => {
    if (!name) return "IN";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/profile/current");
        const loggedInUsername = localStorage.getItem("username") || "Intern";
        const profileData = {
          ...res.data,
          name: loggedInUsername,
          email: res.data.email || localStorage.getItem("email") || "",
        };
        setProfile(profileData);
        setForm(profileData);
      } catch (err) {
        const fallback = {
          name: localStorage.getItem("username") || "Intern",
          email: localStorage.getItem("email") || "",
          age: "", gender: "", skills: "", dob: "", image: "",
        };
        setProfile(fallback);
        setForm(fallback);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;



    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/profile/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setForm((prev) => ({ ...prev, image: res.data.imageUrl }));
      toast.success("Image uploaded!");
    } catch (err) {
      toast.error("Image upload failed!");
    }
  };

  const handleUpdate = async () => {
    confirm("Are you sure you want to update your profile?", async () => {
      try {
        await api.put("/profile/current", form);
        localStorage.setItem("username", form.name);
        localStorage.setItem("userImage", form.image || "");
        setProfile({ ...profile, ...form });
        setShowModal(false);
        toast.success("Profile updated successfully!");
        setTimeout(() => window.location.reload(), 1500);
      } catch (err) {
        toast.error("Failed to update profile!");
      } finally {
        closeConfirmation();
      }
    }, "Update Profile");
  };

  const skillsArray = profile?.skills
    ? profile.skills.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  if (!profile) return (
    <div className="mp-loading">
      <div className="mp-spinner"></div>
      <p>Loading profile...</p>
    </div>
  );

  return (
    <div className="mp-wrapper">
      <div className="mp-bg-circle mp-bg-circle--1"></div>
      <div className="mp-bg-circle mp-bg-circle--2"></div>

      <div className="mp-container">
        <div className="mp-left">
          <div className="mp-avatar-ring">
            {profile.image ? (
              <img
                src={getImageUrl(profile.image)}  
                className="mp-avatar-img"
                alt={profile.name}
              />
            ) : (
              <div className="mp-avatar-initials">{getInitials(profile.name)}</div>
            )}
          </div>
          <h1 className="mp-name">{profile.name}</h1>
          <p className="mp-email">✉ {profile.email}</p>
          <div className="mp-role-badge">
            <span>🎓 Intern · Batch 2026</span>
          </div>
          <button className="mp-edit-btn" onClick={() => setShowModal(true)}>
            ✏️ Edit Profile
          </button>
        </div>

        <div className="mp-right">
          <h2 className="mp-section-title">Profile Details</h2>
          <div className="mp-details-grid">
            <div className="mp-detail-item">
              <span className="mp-detail-icon">🎂</span>
              <div>
                <p className="mp-detail-label">Age</p>
                <p className="mp-detail-value">{profile.age || "—"}</p>
              </div>
            </div>
            <div className="mp-detail-item">
              <span className="mp-detail-icon">📅</span>
              <div>
                <p className="mp-detail-label">Date of Birth</p>
                <p className="mp-detail-value">{profile.dob || "—"}</p>
              </div>
            </div>
            <div className="mp-detail-item">
              <span className="mp-detail-icon">🧑</span>
              <div>
                <p className="mp-detail-label">Gender</p>
                <p className="mp-detail-value">{profile.gender || "—"}</p>
              </div>
            </div>
            <div className="mp-detail-item">
              <span className="mp-detail-icon">💼</span>
              <div>
                <p className="mp-detail-label">Role</p>
                <p className="mp-detail-value">Intern</p>
              </div>
            </div>
          </div>

          <div className="mp-skills-section">
            <p className="mp-detail-label" style={{ marginBottom: "10px" }}>🛠 Skills</p>
            <div className="mp-skills-list">
              {skillsArray.length > 0 ? (
                skillsArray.map((skill, i) => (
                  <span className="mp-skill-tag" key={i}>{skill}</span>
                ))
              ) : (
                <span className="mp-skill-empty">No skills added yet</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="mp-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="mp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mp-modal-header">
              <h2>Edit Profile</h2>
              <button className="mp-modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="mp-modal-avatar">
              {form.image ? (
                <img
                  src={getImageUrl(form.image)}  
                  alt="preview"
                  className="mp-modal-img"
                />
              ) : (
                <div className="mp-modal-initials">{getInitials(form.name)}</div>
              )}
              <label className="mp-upload-label">
                📷 Upload Photo
                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
              </label>
            </div>

            <div className="mp-modal-fields">
              <div className="mp-field">
                <label>Full Name</label>
                <input name="name" value={form.name || ""} onChange={handleChange} placeholder="Full Name" />
              </div>
              <div className="mp-field-row">
                <div className="mp-field">
                  <label>Age</label>
                  <input name="age" value={form.age || ""} onChange={handleChange} placeholder="Age" type="number" />
                </div>
                <div className="mp-field">
                  <label>Gender</label>
                  <select name="gender" value={form.gender || ""} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="mp-field">
                <label>Date of Birth</label>
                <input name="dob" type="date" value={form.dob || ""} onChange={handleChange} />
              </div>
              <div className="mp-field">
                <label>Skills <span style={{ fontWeight: 400, color: "#999" }}>(comma separated)</span></label>
                <input name="skills" value={form.skills || ""} onChange={handleChange} placeholder="React, Java, Figma" />
              </div>
            </div>

            <div className="mp-modal-actions">
              <button className="mp-btn-save" onClick={handleUpdate}>✅ Save Changes</button>
              <button className="mp-btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {confirmation.isOpen && (
        <div className="mp-confirm-overlay" onClick={closeConfirmation}>
          <div className="mp-confirm-box" onClick={(e) => e.stopPropagation()}>
            <h3>{confirmation.title}</h3>
            <p>{confirmation.message}</p>
            <div className="mp-confirm-buttons">
              <button className="mp-confirm-no" onClick={closeConfirmation}>No</button>
              <button className="mp-confirm-yes" onClick={confirmation.onConfirm}>Yes</button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}

export default MyProfile;
