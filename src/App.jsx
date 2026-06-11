import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Header";
import HomePanel from "./components/HomePanel";
import CheckoutPanel from "./components/CheckoutPanel";
import AboutPanel from "./components/AboutPanel";
import ErrorPage from "./components/ErrorPage";
import DetectionPage from "./components/DetectionPage";

// ✅ Import your global context provider
import { ImageProvider } from "./context/ImageContext";

export default function App() {
  return (
    <ImageProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Sidebar />
          <div className="main-area">
            <Routes>
              <Route path="/" element={<HomePanel />} />
              <Route path="/checkout" element={<CheckoutPanel />} />
              <Route path="/about" element={<AboutPanel />} />
              <Route path="/error" element={<ErrorPage />} />
              <Route path="/detection" element={<DetectionPage />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </ImageProvider>
  );
}
