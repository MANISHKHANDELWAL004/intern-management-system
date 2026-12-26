

import React, { useState, useEffect, useRef } from "react";
import "./Profile.css";
import axios from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useConfirmation from "../hooks/useConfirmation";

const getImageUrl = (image) =>
  image?.startsWith('/uploads/') ? `http://localhost:8080${image}` : image;

function Profile({ isDashboard = false, onUserClick, search }) {
  const [profiles, setProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "", phone: "", gender: "", dob: "", skills: "", image: "",
  });

  const overlayRef = useRef(null);
  const { confirmation, confirm, closeConfirmation } = useConfirmation();

 
  useEffect(() => { setPage(0); }, [search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
   
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post("/profile/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setForm((prev) => ({ ...prev, image: res.data.imageUrl }));
      toast.success("Image uploaded!");
    } catch {
      toast.error("Image upload failed!");
    }
  };

  const resetForm = () => {
    setForm({ name: "", phone: "", gender: "", dob: "", skills: "", image: "" });
    setErrors({});
    setEditId(null);
  };

  const openModal = () => setModalOpen(true);

  const closeModal = () => {
    setModalOpen(false);
    resetForm();
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) closeModal();
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setModalOpen(false); resetForm(); } };
    if (modalOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const fetchProfiles = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get("/profile/interns");
      setProfiles(res.data);
    } catch {
      toast.error("Failed to load profiles");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchProfiles(); }, []);

  const filteredInterns = profiles.filter((p) =>
    p.name.toLowerCase().includes((search || "").toLowerCase())
  );

  const paginatedInterns = filteredInterns.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const totalPages = Math.ceil(filteredInterns.length / rowsPerPage);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone.trim())) newErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.gender) newErrors.gender = "Please select a gender";
    if (!form.dob) newErrors.dob = "Date of birth is required";
    if (!form.skills.trim()) newErrors.skills = "Please enter at least one skill";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    try {
      if (editId) {
        const res = await axios.put(`/profile/${editId}`, form);
        toast.success(res.data.status || "Profile updated!");
        setProfiles((prev) =>
          prev.map((p) => (p.id === editId ? { ...form, id: editId } : p))
        );
      } else {
        const res = await axios.post("/profile", { ...form, type: "INTERN" });
        toast.success(res.data.status || "Profile added!");
        setProfiles((prev) => [{ ...form, id: res.data.id }, ...prev]);
        setPage(0);
      }
      closeModal();
    } catch {
      toast.error("Failed to save profile");
    }
  };

  const deleteProfile = async (id) => {
    confirm("Are you sure you want to delete this profile? This action cannot be undone!", async () => {
      try {
        await axios.delete(`/profile/${id}`);
        setProfiles((prev) => prev.filter((p) => p.id !== id));
        toast.success("Profile deleted!");
        if (paginatedInterns.length === 1 && page > 0) setPage(page - 1);
      } catch {
        toast.error("Failed to delete profile");
      } finally {
        closeConfirmation();
      }
    }, "Delete Profile");
  };

  const editProfile = (p) => {
    confirm("Are you sure you want to edit this profile?", () => {
      closeConfirmation();
      setForm(p);
      setEditId(p.id);
      openModal();
    }, "Edit Profile");
  };

  const getInitials = (name) =>
    name ? name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  const getPaginationText = () => {
    if (filteredInterns.length === 0) return "No results";
    const start = page * rowsPerPage + 1;
    const end = Math.min((page + 1) * rowsPerPage, filteredInterns.length);
    return `Showing ${start}-${end} of ${filteredInterns.length}`;
  };

  const ConfirmDialog = () => (
    <div className="profile-confirm-overlay" onClick={closeConfirmation}>
      <div className="profile-confirm-box" onClick={(e) => e.stopPropagation()}>
        <h3>{confirmation.title}</h3>
        <p>{confirmation.message}</p>
        <div className="profile-confirm-buttons">
          <button className="profile-confirm-no" onClick={closeConfirmation}>No</button>
          <button className="profile-confirm-yes" onClick={confirmation.onConfirm}>Yes</button>
        </div>
      </div>
    </div>
  );

  const Modal = (
    <div
      className={`modal-overlay ${modalOpen ? "open" : ""}`}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className="modal-backdrop" />
      <div className="modal-box" style={{ overflowY: "auto", maxHeight: "90vh" }}>
        <div className="modal-header">
          <h3>{editId ? "Edit Intern" : "Add New Intern"}</h3>
          <button className="modal-close" onClick={closeModal}>X</button>
        </div>
        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className={errors.name ? "input-error" : ""} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div className="form-field">
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className={errors.phone ? "input-error" : ""} />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
          <div className="form-field">
            <select name="gender" value={form.gender} onChange={handleChange} className={errors.gender ? "input-error" : ""}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {errors.gender && <span className="field-error">{errors.gender}</span>}
          </div>
          <div className="form-field">
            <input type="date" name="dob" value={form.dob} onChange={handleChange} className={errors.dob ? "input-error" : ""} />
            {errors.dob && <span className="field-error">{errors.dob}</span>}
          </div>
          <div className="form-field">
            <input name="skills" placeholder="Skills (e.g. React, Node.js)" value={form.skills} onChange={handleChange} className={errors.skills ? "input-error" : ""} />
            {errors.skills && <span className="field-error">{errors.skills}</span>}
          </div>
          <div className="form-field">
            <input type="file" accept="image/*" onChange={handleImage} />
          </div>
          <button type="submit" className="modal-submit">
            {editId ? "Update Profile" : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );

  if (isDashboard) {
    return (
      <>
        <div className="intern-table">
          {isLoading && <div className="loading">Loading...</div>}
          <div className="intern-header">
            <span>Name</span>
            <span>Phone</span>
            <span>Gender</span>
            <span>DOB</span>
            <span>Skills</span>
          </div>
          {paginatedInterns.length > 0 ? (
            paginatedInterns.map((p) => (
              <div className="intern-row" key={p.id} onClick={() => onUserClick && onUserClick(p)}>
                <span className="intern-name">
                  <div className="avatar">
                    {p.image ? (
                      <img src={getImageUrl(p.image)} alt={p.name} />
                    ) : (
                      getInitials(p.name)
                    )}
                  </div>
                  {p.name}
                </span>
                <span>{p.phone}</span>
                <span>{p.gender}</span>
                <span>{p.dob}</span>
                <span>{p.skills}</span>
              </div>
            ))
          ) : (
            <div className="no-results">No interns found</div>
          )}
          <div className="pagination-controls">
            <div className="rows-per-page">
              <label>Rows per page:</label>
              <select value={rowsPerPage} onChange={(e) => { setRowsPerPage(Number(e.target.value)); setPage(0); }}>
                {[5, 10, 20, 50].map((s) => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
            <div className="pagination-info">{getPaginationText()}</div>
            <div className="pagination-buttons">
              <button disabled={page === 0} onClick={() => setPage(page - 1)} className="pagination-button">Prev</button>
              <button disabled={page >= totalPages - 1} onClick={() => setPage(page + 1)} className="pagination-button">Next</button>
            </div>
          </div>
        </div>
        {confirmation.isOpen && <ConfirmDialog />}
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <div className={`profile-page ${modalOpen ? "page-blurred" : ""}`} style={{ height: "100vh", overflowY: "auto" }}>
        <div className="profile-topbar">
          <h2>User Profiles</h2>
          <button className="open-modal-btn" onClick={openModal}>+ Add Intern</button>
        </div>
        {isLoading ? (
          <div className="loading">Loading profiles...</div>
        ) : (
          <div className="profile-cards">
            {profiles.length === 0 ? (
              <div className="no-results">No profiles yet. Add one!</div>
            ) : (
              profiles.map((p) => (
                <div className="profile-card" key={p.id}>
                  <div className="profile-avatar">
                    {p.image ? (
                      <img src={getImageUrl(p.image)} alt={p.name} />
                    ) : (
                      <span>{getInitials(p.name)}</span>
                    )}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.phone}</p>
                  <p>{p.gender} - {p.dob}</p>
                  <span className="skill-badge">{p.skills}</span>
                  <div className="card-buttons">
                    <button onClick={() => editProfile(p)}>Edit</button>
                    <button onClick={() => deleteProfile(p.id)}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      {Modal}
      {confirmation.isOpen && <ConfirmDialog />}
      <ToastContainer />
    </>
  );
}

export default Profile;