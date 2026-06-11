import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react"; // optional icon library

export default function ErrorPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve error message passed via navigation
  const message = location.state?.message || "An unexpected error occurred.";

  return (
    <div className="error-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={22} />
      </button>

      <div className="error-content">
        <h1>⚠️ Error</h1>
        <p>{message}</p>
        <button className="retry-btn" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    </div>
  );
}
