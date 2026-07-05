import React from "react";
import { CalendarDays, Sun, CloudSun, MoonStar } from "lucide-react";

export default function DashboardHero({ faculty }) {
    const now = new Date();

    const hour = now.getHours();

    let greeting = "Good Morning";
    let Icon = Sun;

    if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon";
        Icon = CloudSun;
    } else if (hour >= 17) {
        greeting = "Good Evening";
        Icon = MoonStar;
    }

    const today = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="hero-card">

            <div className="hero-left">

                <div className="hero-title">

                    <Icon size={34} className="hero-icon" />

                    <div>
                        <h1>{greeting}, {faculty?.name?.split(" ")[0]} 👋</h1>

                        <p>
                            Welcome back! Here's your teaching schedule for today.
                        </p>
                    </div>

                </div>

            </div>

            <div className="hero-right">

                <CalendarDays size={20} />

                <span>{today}</span>

            </div>

        </div>
    );
}