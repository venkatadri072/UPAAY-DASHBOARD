import React from "react";
import { NavLink } from "react-router-dom";
import "./Slidebar.css";

const menuItems = [
  { icon: "🏠", text: "Home", route: "/dashboard" },
  { icon: "💬", text: "Messages", route: "/messages" },
  { icon: "🗂️", text: "Tasks", route: "/tasks" },
  { icon: "👥", text: "Members", route: "/members" },
  { icon: "⚙️", text: "Settings", route: "/settings" },
];

const projects = [
  { color: "#24CC83", name: "Mobile App", selected: true },
  { color: "#FBC02D", name: "Website Redesign" },
  { color: "#A259FF", name: "Design System" },
  { color: "#CBDFEC", name: "Wireframes" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-avatar"></span>
        <span className="sidebar-title">Project M.</span>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink key={item.text} to={item.route} className="sidebar-link" activeClassName="active">
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.text}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-projects-section">
        <div className="sidebar-projects-header">
          <span>MY PROJECTS</span>
          <button className="sidebar-add-btn">+</button>
        </div>
        <ul className="sidebar-project-list">
          {projects.map((proj) => (
            <li className={`sidebar-project-item${proj.selected ? " selected" : ""}`} key={proj.name}>
              <span className="sidebar-project-dot" style={{ background: proj.color }} />
              <span className="sidebar-project-name">{proj.name}</span>
              {proj.selected ? <span className="sidebar-more">•••</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="sidebar-bottom-hint">
        <span role="img" aria-label="hint" className="sidebar-hint-icon">
          💡
        </span>
      </div>
    </aside>
  );
}
