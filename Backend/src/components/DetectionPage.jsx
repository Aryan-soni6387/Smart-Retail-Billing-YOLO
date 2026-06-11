import React from "react";
import { useImageContext } from "../context/ImageContext";

export default function DetectionPage() {
  const { uploadedImage, detectedImage, isProcessing } = useImageContext();

  return (
    <div
      className="frame-card"
      style={{
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "50vh",
        minWidth: "700px",
        padding: "20px",
        background: "#ede9fe",
      }}
    >
      <div
        className="image-box"
        style={{
          width: "700px",
          height: "600px",
          borderRadius: "20px",
          overflow: "hidden",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
          marginBottom: "40px",
        }}
      >
        {!uploadedImage ? (
          <p style={{ color: "gray" }}>Upload image first</p>
        ) : isProcessing ? (
          <div>
            <div className="spinner" />
            <p style={{ color: "gray" }}>Processing image...</p>
          </div>
        ) : detectedImage ? (
          <img
            src={detectedImage}
            alt="Detected Result"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : (
          <p style={{ color: "gray" }}>No result found</p>
        )}
      </div>

      <button
        className="cta-main"
        onClick={() => (window.location.href = "/checkout")}
        disabled={!detectedImage}
        style={!detectedImage ? { opacity: 0.5, cursor: "not-allowed" } : {}}
      >
        GENERATE BILL
      </button>
    </div>
  );
}
