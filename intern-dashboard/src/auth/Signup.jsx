
import React, { useState } from "react";
// import "./Login.css"; /* reuse same styles */
import "../auth/Login.css"
// import "../styles/signup.css";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.message === "User registered successfully") {
        toast.success("Account created successfully 🎉");
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Server error. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card__panel">
          <div className="login-card__panel-logo">
            <svg viewBox="0 0 20 20" fill="white"><path d="M10 2L3 7v6l7 5 7-5V7z" /></svg>
          </div>
          <h2 className="login-card__panel-title">Join Intern Panel</h2>
          <p className="login-card__panel-sub">
            Create your account and start tracking your internship journey.
          </p>
          <div className="login-card__panel-dots">
            <span /><span /><span />
          </div>
        </div>

        <div className="login-card__form-side">
          <h1 className="login-form__title">Create Account</h1>
          <p className="login-form__sub">Join our intern program today</p>

          <form onSubmit={handleSignup}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-wrap">
                {/* <FaUser className="input-icon" /> */}
                <input className="form-input" type="text" placeholder="Your full name"
                  value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrap">
                {/* <FaEnvelope className="input-icon" /> */}
                <input className="form-input" type="email" placeholder="you@company.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <FaLock className="input-icon" />
                <input className="form-input" type="password" placeholder="Min. 6 characters"
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
            <p className="login-form__switch">
              Already have an account? <Link to="/">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
