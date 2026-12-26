
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 4h7v7H2V4zm9 0h7v4h-7V4zm0 6h7v6h-7v-6zm-9 2h7v4H2v-4z" />
      </svg>
    ),
  },
  {
    to: "/profile",
    label: "Interns",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <circle cx="10" cy="7" r="4" />
        <path d="M2 17c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    to: "/tasks",
    label: "Tasks",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M3 4h14v2H3V4zm0 5h14v2H3V9zm0 5h9v2H3v-2z" />
      </svg>
    ),
  },
  {
    to: "/calendar",
    label: "Calendar",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M6 2v2H4a2 2 0 00-2 2v2h16V6a2 2 0 00-2-2h-2V2h-2v2H8V2H6zm12 8H2v6a2 2 0 002 2h12a2 2 0 002-2v-6z" />
      </svg>
    ),
  },
  {
    to: "/analytics",
    label: "Analytics",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M3 17h14v-2H3v2zM5 13h2V7H5v6zm4 0h2V3H9v10zm4 0h2V9h-2v4z" />
      </svg>
    ),
  },
  {
    to: "/settings",
    label: "Settings",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 13a3 3 0 100-6 3 3 0 000 6zm6.9-3a6.9 6.9 0 00-.1-1.1l1.6-1.2-1.5-2.6-1.9.8A7 7 0 0013.8 5l-.3-2h-3l-.3 2a7 7 0 00-1.2.9L7 5.1 5.5 7.7l1.6 1.2a6.9 6.9 0 000 2.2L5.5 12.3 7 14.9l1.9-.8a7 7 0 001.2.9l.3 2h3l.3-2a7 7 0 001.2-.9l1.9.8 1.5-2.6-1.6-1.2a6.9 6.9 0 00.1-1.1z" />
      </svg>
    ),
  },
];

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "Intern";
  const initials = username.slice(0, 2).toUpperCase();
  const [userImage, setUserImage] = useState("");

  // Helper function for image URL
  const getImageUrl = (image) => {
    if (!image) return "";
    return image?.startsWith('/uploads/') ? `http://localhost:8080${image}` : image;
  };

  // Fetch user image from API and localStorage
  const fetchUserImage = () => {
    // First check localStorage for immediate update
    const storedImage = localStorage.getItem("userImage");
    if (storedImage && storedImage !== "null") {
      setUserImage(storedImage);
    }

    // Then fetch from API to sync
    api.get("/profile/current")
      .then((res) => {
        if (res.data.image) {
          const imageUrl = res.data.image;
          setUserImage(imageUrl);
          localStorage.setItem("userImage", imageUrl);
        } else {
          // Clear if no image
          localStorage.removeItem("userImage");
          setUserImage("");
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    // Initial fetch
    fetchUserImage();

    // Listen for storage changes (when image updates in another tab/component)
    const handleStorageChange = (e) => {
      if (e.key === "userImage") {
        setUserImage(e.newValue);
      }
    };

    // Custom event listener for same-tab updates
    const handleImageUpdate = () => {
      fetchUserImage();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("userImageUpdated", handleImageUpdate);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userImageUpdated", handleImageUpdate);
    };
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <svg viewBox="0 0 20 20" fill="white">
            <path d="M10 2L3 7v6l7 5 7-5V7z" />
          </svg>
        </div>
        <div>
          <div className="sidebar__logo-text">Intern Panel</div>
          <div className="sidebar__logo-sub">Batch 2026</div>
        </div>
      </div>

      <nav className="sidebar__nav">
        <span className="sidebar__nav-label">Main</span>
        {navItems.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link
              to={item.to}
              key={item.to}
              className={`sidebar__nav-item${active ? " sidebar__nav-item--active" : ""}`}
            >
              <span className="sidebar__nav-icon">{item.icon}</span>
              {item.label}
              <br /><br />
              {active && <span className="sidebar__nav-dot" />}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar__footer" onClick={() => navigate("/my-profile")} style={{ cursor: "pointer" }}>
        <div className="sidebar__avatar">
          {userImage ? (
            <img src={getImageUrl(userImage)} alt={username} className="sidebar__avatar-img" />
          ) : (
            initials
          )}
        </div>
        <div>
          <div className="sidebar__user-name">{username}</div>
          <div className="sidebar__user-role">Intern · Active</div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;