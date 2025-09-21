import React from "react";

export default function Navbar({ onAdd }) {
  return (
    <header className="navbar">
      <div className="left">
        <span className="logo-square" />
        <h1 className="app-title">Mobile App</h1>
      </div>
      <div className="right">
        <input className="search" placeholder="Search tasks..." />
        <button className="primary" onClick={onAdd}>+ New Task</button>
        <div className="avatar" />
      </div>
    </header>
  );
}
