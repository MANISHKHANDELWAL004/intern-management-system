


import React from 'react'
import './NotFound.css'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-container">
      <h1 className="notfound-title">404 Page Under Construction!!</h1>
      <p className="notfound-text">Page Not Found uff sorry</p>
      <button className="notfound-btn" onClick={() => navigate("/")}>
        Go Home
      </button>
    </div>
  )
}

export default NotFound