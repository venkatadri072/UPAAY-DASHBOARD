import React from "react";
import "./Topbar.css";

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <input
          className="topbar-search"
          type="text"
          placeholder="Search for anything..."
        />
      </div>
      <div className="topbar-right">
        {/* Example controls: calendar, notifications, etc. */}
        <button className="topbar-icon" title="Calendar">📅</button>
        <button className="topbar-icon" title="Notifications">🔔</button>
        <button className="topbar-icon" title="Help">❓</button>
        <button className="topbar-icon" title="Share">🤝</button>
        {/* User profile */}
        <div className="topbar-user">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            className="topbar-avatar"
            alt="User"
          />
          <span className="topbar-user-info">
            <span className="topbar-user-name">Palak Jain</span>
            <span className="topbar-user-location">Rajasthan, India</span>
          </span>
        </div>
      </div>
    </div>
  );
}
