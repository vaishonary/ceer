import React, { useState } from "react";
import "./faculty.css";

import FacultyHeader from "./FacultyHeader";
import FacultySidebar from "./FacultySidebar";
import FacultyFooter from "./FacultyFooter";
import FacultyDashboard from "./FacultyDashboard";

export default function FacultyLayout() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="faculty-layout">
      <FacultyHeader />

      <div className="faculty-body">
        <FacultySidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

        <main className="faculty-main">
          <FacultyDashboard activeSection={activeSection} />
        </main>
      </div>

      <FacultyFooter />
    </div>
  );
}