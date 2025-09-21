import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/tasksSlice";

export default function AddTaskModal({ onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Work",
    priority: "Medium",
    dueDate: "",
    status: "todo",
    assignees: [],
    comments: 0,
    files: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((old) => ({ ...old, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    dispatch(addTask(form));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>New Task</h3>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            Description
            <textarea name="description" value={form.description} onChange={handleChange} />
          </label>
          <div className="modal-grid-2">
            <label>
              Category
              <select name="category" value={form.category} onChange={handleChange}>
                <option>Work</option>
                <option>Personal</option>
                <option>Urgent</option>
              </select>
            </label>
            <label>
              Priority
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </label>
          </div>
          <label>
            Due Date
            <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="todo">To Do</option>
              <option value="inprogress">On Progress</option>
              <option value="done">Done</option>
            </select>
          </label>
          <div className="modal-actions">
            <button type="button" className="ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
