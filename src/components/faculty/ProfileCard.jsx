import React from "react";

export default function ProfileCard({ faculty }) {
    if (!faculty) {
        return (
            <div className="profile-section">
                <div className="profile-empty">
                    Faculty information could not be found.
                </div>
            </div>
        );
    }

    const initials = faculty.name
        .split(" ")
        .filter((word) => word.length > 0)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    return (
        <div className="profile-section">
            <div className="profile-header">
                <div>
                    <span className="profile-label">Faculty Profile</span>
                    <h2>Your Information</h2>
                </div>

                <span className="profile-status">
                    <span className="status-dot"></span>
                    Active Faculty
                </span>
            </div>

            <div className="profile-content">
                <div className="profile-identity">
                    <div className="profile-avatar">
                        {initials}
                    </div>

                    <div className="profile-name">
                        <h3>{faculty.name}</h3>
                        <p>{faculty.designation}</p>

                        <span className="department-pill">
                            {faculty.department}
                        </span>
                    </div>
                </div>

                <div className="profile-details">
                    <div className="profile-detail-card">
                        <div className="detail-icon email-icon">
                            ✉
                        </div>

                        <div>
                            <span>Email Address</span>
                            <p>{faculty.email}</p>
                        </div>
                    </div>

                    <div className="profile-detail-card">
                        <div className="detail-icon phone-icon">
                            ☎
                        </div>

                        <div>
                            <span>Phone Number</span>
                            <p>{faculty.phone}</p>
                        </div>
                    </div>

                    <div className="profile-detail-card">
                        <div className="detail-icon department-icon">
                            ◈
                        </div>

                        <div>
                            <span>Department</span>
                            <p>{faculty.department}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}