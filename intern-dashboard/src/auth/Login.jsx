
import React, { useState } from "react";
// import "./Login.css";
import '../auth/Login.css'
// import '../styles/Login.css'
import { Link, useNavigate } from "react-router-dom";
import { FaEyeSlash, FaEye, FaEnvelope, FaLock } from "react-icons/fa";
import toast from "react-hot-toast";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  

  const validateForm = () => {
    let newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleLogin = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  setLoading(true);
  try {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
  localStorage.setItem("email", data.email);                
      localStorage.setItem("userId", data.userId);

      toast.success("Login successful 🎉");
      navigate("/dashboard");
    } else {
      // error case - GlobalExceptionHandler ka response aayega
      toast.error(data.error || "Invalid credentials");
    }
  } catch (error) {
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
            <svg viewBox="0 0 20 20" fill="white">
              <path d="M10 2L3 7v6l7 5 7-5V7z" />
            </svg>
          </div>
          <h2 className="login-card__panel-title">Intern Panel</h2>
          <p className="login-card__panel-sub">
            Your workspace for tasks, profiles, and progress tracking.
          </p>
          <div className="login-card__panel-dots">
            <span />
            <span />
            <span />
          </div>
        </div>


        <div className="login-card__form-side">
          <h1 className="login-form__title">Welcome back</h1>
          <p className="login-form__sub">Sign in to your intern dashboard</p>

          <form onSubmit={handleLogin} noValidate>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div className="input-wrap">
                {/* <FaEnvelope className="input-icon" /> */}
                <input
                  type="text"
                  className={`form-input${errors.email ? " form-input--error" : ""}`}
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrap">
                <FaLock className="input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-input${errors.password ? " form-input--error" : ""}`}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="input-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <p className="login-form__switch">
              Don't have an account?{" "}
              <Link to="/signup">Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
