import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import MobileLandingPage from "./components/MobileLandingPage";
import FacultyPage from "./components/faculty/FacultyPage";

function App() {
  const isMobile =
    typeof window !== "undefined" && window.innerWidth <= 768;

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={isMobile ? <MobileLandingPage /> : <LandingPage />}
        />

        {/* Faculty Dashboard */}
        <Route
          path="/Faculty"
          element={<FacultyPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
