import React from "react";
import Illustration from "../assets/illustration.png";
import { useNavigate } from "react-router-dom";
import { useImageContext } from "../context/ImageContext";

export default function HomePanel() {
  const navigate = useNavigate();
  const {
    uploadedImage,
    handleUpload,
    handleRemove,
    handleDetection,
    startProcessing,
  } = useImageContext();

  async function handleFileUpload() {
    await window.electronAPI.clearProducts();

    const originalPath = await window.electronAPI.openFile();
    if (!originalPath) return;

    const savedPath = await window.electronAPI.saveImageCopy(originalPath);
    if (savedPath) {
      const normalized = savedPath.replace(/\\/g, "/");
      const url = `file:///${normalized}?t=${Date.now()}`;
      handleUpload(url);
    }
  }

  async function removeImage() {
    if (uploadedImage && window.electronAPI?.deleteImageFile) {
      const diskPath = uploadedImage.replace("file:///", "").split("?")[0];
      await window.electronAPI.deleteImageFile(diskPath);
    }
    handleRemove();
  }

  async function runPython() {
    if (!window.electronAPI?.runPython) {
      alert("Bridge not available — restart app");
      return;
    }

    startProcessing(); // show spinner in DetectionPage
    navigate("/detection"); // move to detection page

    // Run backend async
    const result = await window.electronAPI.runPython(uploadedImage);
    console.log("Python Finished:", result);

    if (result) {
      // ✅ Already file:/// path from backend, just add cache-buster
      const url = `${result}?t=${Date.now()}`;
      handleDetection(url);
    } else {
      alert("Detection failed — please try again.");
    }
  }

  return (
    <div className="frame-card" style={{ textAlign: "center" }}>
      <div className="image-box" style={{ marginBottom: "12px" }}>
        {uploadedImage ? (
          <img
            src={uploadedImage}
            alt="Uploaded"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
            }}
          />
        ) : (
          <div className="placeholder" style={{ opacity: 0.7 }}>
            <img
              src={Illustration}
              className="upload-icon"
              alt="Upload"
              style={{ height: "360px" }}
            />
          </div>
        )}
      </div>

      <button className="upload-btn" onClick={handleFileUpload}>
        Upload Image
      </button>

      <button className="upload-btn" onClick={removeImage} disabled={!uploadedImage}>
        Remove Image
      </button>

      <button
        className="cta-main"
        onClick={runPython}
        disabled={!uploadedImage}
        style={!uploadedImage ? { opacity: 0.5, cursor: "not-allowed" } : {}}
      >
        Shop
      </button>
    </div>
  );
}
