import React from "react";

export default function WeeklySchedule({ classes }) {
    const days = ["monday", "tuesday", "wednesday", "thursday", "friday"];

    const formatDay = (day) => {
        return day.charAt(0).toUpperCase() + day.slice(1);
    };

    return (
        <div className="weekly-section">
            <div className="section-header">
                <h2>Weekly Schedule</h2>
                <span>{classes.length} Sessions</span>
            </div>

            <div className="week-grid">
                {days.map((day) => {
                    const dayClasses = classes.filter((cls) => cls.day === day);

                    return (
                        <div className="day-card" key={day}>
                            <h3>{formatDay(day)}</h3>

                            {dayClasses.length === 0 ? (
                                <p className="no-day-class">No sessions</p>
                            ) : (
                                <div className="day-sessions">
                                    {dayClasses.map((cls, index) => (
                                        <div className="session-item" key={index}>
                                            <div className="session-time">
                                                {cls.startTime} - {cls.endTime}
                                            </div>

                                            <div className="session-subject">
                                                {cls.subject}
                                            </div>

                                            <div className="session-meta">
                                                {cls.section} • {cls.room}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}