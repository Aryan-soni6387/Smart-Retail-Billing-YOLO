import React, { createContext, useContext, useState } from "react";

const ImageContext = createContext();

export function ImageProvider({ children }) {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [detectedImage, setDetectedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // ✅ When user uploads new image
  const handleUpload = (imagePath) => {
    setUploadedImage(imagePath);
    setDetectedImage(null);
    setIsProcessing(false);
  };

  // ✅ When backend starts processing
  const startProcessing = () => {
    setIsProcessing(true);
    setDetectedImage(null);
  };

  // ✅ When detection result is received
  const handleDetection = (detectedPath) => {
    setDetectedImage(detectedPath);
    setIsProcessing(false);
  };

  // ✅ When image is removed
  const handleRemove = () => {
    setUploadedImage(null);
    setDetectedImage(null);
    setIsProcessing(false);
  };

  return (
    <ImageContext.Provider
      value={{
        uploadedImage,
        detectedImage,
        isProcessing,
        handleUpload,
        handleRemove,
        handleDetection,
        startProcessing,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
}

export function useImageContext() {
  return useContext(ImageContext);
}
