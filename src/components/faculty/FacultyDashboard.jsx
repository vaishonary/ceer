import React, { useState } from "react";
import "./faculty.css";

import facultyData from "../../data/faculty.json";
import scheduleData from "../../data/schedule.json";

import DashboardHero from "./DashboardHero";
import SummaryCards from "./SummaryCards";
import TodayClasses from "./TodayClasses";
import WeeklySchedule from "./WeeklySchedule";
import ProfileCard from "./ProfileCard";


export default function FacultyDashboard({ activeSection }) {


  // Temporary logged-in faculty
  const loggedInUser = {
    email: "b.sureshram@cmrcet.ac.in",
  };

  // Faculty details
  const faculty = facultyData.find(
    (item) => item.email === loggedInUser.email
  );

  // Schedule of logged-in faculty
  const mySchedule = scheduleData.filter(
    (item) => item.facultyEmail === loggedInUser.email
  );

  // Current day
  const today = new Date()
    .toLocaleDateString("en-US", {
      weekday: "long",
    })
    .toLowerCase();

  // Today's classes
  const todaysClasses = mySchedule.filter(
    (item) => item.day === today
  );


  return (
    <div className="faculty-dashboard">
      {activeSection === "dashboard" && (
        <>
          <DashboardHero faculty={faculty} />
          <SummaryCards classes={mySchedule} />

          <div className="dashboard-main">
            <div className="left-column">
              <TodayClasses classes={todaysClasses} />
            </div>

            <div className="right-column">
              <WeeklySchedule classes={mySchedule} />
            </div>
          </div>

          <ProfileCard faculty={faculty} />
        </>
      )}

      {activeSection === "schedule" && (
        <WeeklySchedule classes={mySchedule} />
      )}

      {activeSection === "profile" && (
        <ProfileCard faculty={faculty} />
      )}
    </div>
  );
}