import React from "react";
import { useSelector } from "react-redux";
import { selectColumnTasks } from "../redux/tasksSlice";
import TaskCard from "./TaskCard";

export default function Column({ status, title, onAdd }) {
  const tasks = useSelector((state) => selectColumnTasks(state, status));

  return (
    <section className={`kanban-column ${status}`}>
      <div className="column-header">
        <span className="column-dot"></span>
        <h3>{title}</h3>
        <span className="column-count">{tasks.length}</span>
        <button className="add-btn" onClick={onAdd} title="Add Task">
          +
        </button>
      </div>
      <div className="column-body">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && <div>No tasks</div>}
      </div>
    </section>
  );
}
