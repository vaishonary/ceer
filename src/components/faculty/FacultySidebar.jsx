import React from "react";

export default function FacultySidebar() {
  return (
    <aside className="faculty-sidebar">

      <button className="sidebar-btn active">
        Dashboard
      </button>

      <button className="sidebar-btn">
        Schedule
      </button>

      <button className="sidebar-btn">
        Profile
      </button>

      <button className="sidebar-btn">
        Logout
      </button>

    </aside>
  );
}