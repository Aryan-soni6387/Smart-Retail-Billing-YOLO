import React, { createContext, useContext, useState } from "react";

const ImageContext = createContext();

export function ImageProvider({ children }) {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [detectedImage, setDetectedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  // Adding a product state tracker to match what DetectionPage expects
  const [products, setProducts] = useState([]); 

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
    setProducts([]);
  };

  // ✅ Fix: Add the missing function that the app is looking for
  const clearProducts = () => {
    setProducts([]);
  };

  return (
    <ImageContext.Provider
      value={{
        uploadedImage,
        detectedImage,
        isProcessing,
        products,
        setProducts,
        handleUpload,
        handleRemove,
        handleDetection,
        startProcessing,
        clearProducts, // ✅ Sharing it out so DetectionPage can read it
      }}
    >
      {children}
    </ImageContext.Provider>
  );
}

export function useImageContext() {
  return useContext(ImageContext);
}