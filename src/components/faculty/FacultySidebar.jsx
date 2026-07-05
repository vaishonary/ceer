import React from "react";

export default function FacultySidebar({ activeSection, setActiveSection }) {
  return (
    <aside className="faculty-sidebar">
      <button
        className={`sidebar-btn ${activeSection === "dashboard" ? "active" : ""}`}
        onClick={() => setActiveSection("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={`sidebar-btn ${activeSection === "schedule" ? "active" : ""}`}
        onClick={() => setActiveSection("schedule")}
      >
        Schedule
      </button>

      <button
        className={`sidebar-btn ${activeSection === "profile" ? "active" : ""}`}
        onClick={() => setActiveSection("profile")}
      >
        Profile
      </button>

      <button className="sidebar-btn">
        Logout
      </button>
    </aside>
  );
}