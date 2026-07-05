import React from "react";

export default function SummaryCards({ classes }) {
    const today = new Date()
        .toLocaleDateString("en-US", {
            weekday: "long",
        })
        .toLowerCase();

    const todaysClasses = classes.filter(
        (cls) => cls.day === today
    );

    const nextClass = todaysClasses.length
        ? todaysClasses[0].startTime
        : "No Class";

    const totalSubjects = new Set(
        classes.map((cls) => cls.subject)
    ).size;

    const totalSections = new Set(
        classes.map((cls) => cls.section)
    ).size;

    const cards = [
        {
            title: "Today's Classes",
            value: todaysClasses.length,
            icon: "📚",
            color: "#5B5FEF",
        },
        {
            title: "Next Class",
            value: nextClass,
            icon: "⏰",
            color: "#10B981",
        },
        {
            title: "Subjects",
            value: totalSubjects,
            icon: "📖",
            color: "#F59E0B",
        },
        {
            title: "Sections",
            value: totalSections,
            icon: "🏫",
            color: "#EF4444",
        },
    ];

    return (
        <div className="summary-grid">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className="summary-card"
                    style={{
                        borderTop: `5px solid ${card.color}`,
                    }}
                >
                    <div className="summary-icon">
                        {card.icon}
                    </div>

                    <div className="summary-content">
                        <h4>{card.title}</h4>

                        <h2>{card.value}</h2>
                    </div>
                </div>
            ))}
        </div>
    );
}