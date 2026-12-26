
import React, { useState, useEffect } from "react";
import './Settings.css';
import { useNavigate } from "react-router-dom";
import api from "../api";
import useConfirmation from "../hooks/useConfirmation";

function Settings() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  
  const [loading, setLoading] = useState(false);
  const { confirmation, confirm, closeConfirmation } = useConfirmation();

  useEffect(() => {
    if (!userId) return;

    const fetchUser = async () => {
      try {
        const res = await api.get(`/auth/user/${userId}`);
        setFormData({
          username: res.data.name || "",
          email: res.data.email || "",
          password: ""
        });
      } catch (err) {
        console.error("Failed to load user:", err);
      }
    };

    fetchUser();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    confirm("Are you sure you want to update your profile?", async () => {
      setLoading(true);
      try {
        const body = { 
          name: formData.username, 
          email: formData.email 
        };
        if (formData.password) body.password = formData.password;

        const res = await api.put(`/auth/update/${userId}`, body);
        alert(res.data.message);

        localStorage.setItem("username", formData.username);
        localStorage.setItem("email", formData.email);
        setFormData({ ...formData, password: "" });
      } catch (err) {
        console.error("Failed to update user:", err);
        alert("Update failed. Please try again.");
      } finally {
        setLoading(false);
        closeConfirmation();
      }
    }, "Update Profile");
  };

  const handleLogout = () => {
    confirm("Are you sure you want to logout?", () => {
      localStorage.clear();
      navigate("/");
      closeConfirmation();
    }, "Logout");
  };

  return (
    <div className="dashboard settings-page">
      <div className="main">
        <div className="navbar">
          <h2>Settings</h2>
        </div>

        <div className="settings-wrapper">
          <div className="settings-box">
            <h3>Admin Profile Settings</h3>

            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Leave blank to keep current"
                />
              </div>

              <button type="submit" className="update-btn" disabled={loading}>
                {loading ? "Updating..." : "Update Profile"}
              </button>

              <button type="button" className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </form>
          </div>
        </div>
      </div>

   
      {confirmation.isOpen && (
        <div className="settings-confirm-overlay" onClick={closeConfirmation}>
          <div className="settings-confirm-box" onClick={(e) => e.stopPropagation()}>
            <h3>{confirmation.title}</h3>
            <p>{confirmation.message}</p>
            <div className="settings-confirm-buttons">
              <button className="settings-confirm-no" onClick={closeConfirmation}>No</button>
              <button className="settings-confirm-yes" onClick={confirmation.onConfirm}>Yes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;

