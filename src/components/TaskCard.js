import React from "react";
import { useDispatch } from "react-redux";
import { moveTask, deleteTask } from "../redux/tasksSlice";

export default function TaskCard({ task }) {
  const dispatch = useDispatch();

  return (
    <article className="kanban-card">
      <div className="card-header">
        <span className={`priority-pill ${task.priority?.toLowerCase()}`}>{task.priority || "Low"}</span>
        <button className="card-more" title="Options">
          ⋯
        </button>
      </div>
      <h4 className="card-title">{task.title}</h4>
      <p className="card-desc">{task.description}</p>
      <div className="card-footer">
        <div className="card-avatars">
          {(task.assignees || []).map((a, i) => (
            <img src={a.avatar} alt={a.name} key={i} className="card-avatar" />
          ))}
        </div>
        <div className="card-comments" title="Comments">
          💬 {task.comments || 0}
        </div>
        <div className="card-files" title="Files">
          📎 {task.files || 0}
        </div>
      </div>
      <div className="card-actions">
        <label htmlFor={`move-select-${task.id}`}>Move to</label>
        <select
          id={`move-select-${task.id}`}
          value={task.status}
          onChange={(e) => dispatch(moveTask(task.id, e.target.value))}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">On Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={() => dispatch(deleteTask(task.id))} title="Delete Task">
          ✕
        </button>
      </div>
    </article>
  );
}
