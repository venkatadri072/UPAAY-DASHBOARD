import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import FilterBar from "../components/FilterBar";
import Board from "../components/Board";
import AddTaskModal from "../components/AddTaskModal";
import "../styles/global.css";

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="dashboard-main">
        <Topbar />
        <h1 className="dashboard-title">Mobile App</h1>
        <FilterBar />
        <Board onAdd={() => setModalOpen(true)} />
        {modalOpen && <AddTaskModal onClose={() => setModalOpen(false)} />}
      </main>
    </div>
  );
}
