import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import MobileLandingPage from "./components/MobileLandingPage";
function App() {
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={isMobile ? <MobileLandingPage /> : <LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
