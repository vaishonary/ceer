import React from "react";
import "./faculty.css";

import FacultyHeader from "./FacultyHeader";
import FacultySidebar from "./FacultySidebar";
import FacultyFooter from "./FacultyFooter";
import FacultyDashboard from "./FacultyDashboard";

export default function FacultyLayout() {
  return (
    <div className="faculty-layout">
      <FacultyHeader />

      <div className="faculty-body">
        <FacultySidebar />

        <main className="faculty-main">
          <FacultyDashboard />
        </main>
      </div>

      <FacultyFooter />
    </div>
  );
}