import React from "react";

export default function TodayClasses({ classes }) {
    return (
        <div className="today-section">

            <div className="section-header">
                <h2>Today's Classes</h2>
                <span>{classes.length} Class{classes.length !== 1 ? "es" : ""}</span>
            </div>

            {classes.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">🎉</div>

                    <h3>No Classes Today</h3>

                    <p>
                        Enjoy your free day! You don't have any scheduled
                        classes today.
                    </p>
                </div>
            ) : (
                <div className="timeline">

                    {classes.map((cls, index) => (
                        <div className="timeline-card" key={index}>

                            <div className="timeline-time">
                                <span>{cls.startTime}</span>

                                <small>{cls.endTime}</small>
                            </div>

                            <div className="timeline-content">

                                <div className="subject-pill">
                                    {cls.subject}
                                </div>

                                <div className="timeline-info">

                                    <div>
                                        👨‍🎓
                                        <span>{cls.section}</span>
                                    </div>

                                    <div>
                                        📍
                                        <span>{cls.room}</span>
                                    </div>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}