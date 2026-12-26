// ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token"); // token check
  if (!token) return <Navigate to="/" replace />; // login pe redirect
  return children; // token hai → page dikhao
};

export default ProtectedRoute;