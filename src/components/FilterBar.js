import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../redux/tasksSlice";

const categories = ["all", "Work", "Personal", "Urgent"];
const priorities = ["all", "High", "Medium", "Low"];
const dues = ["all", "upcoming", "overdue"];

export default function FilterBar() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.tasks.filters);

  const onChange = (key) => (e) => {
    dispatch(setFilters({ [key]: e.target.value }));
  };

  return (
    <div className="filter-bar">
      <select value={filters.category} onChange={onChange("category")}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select value={filters.priority} onChange={onChange("priority")}>
        {priorities.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <select value={filters.due} onChange={onChange("due")}>
        {dues.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
      <input
        className="filter-search"
        placeholder="Search"
        value={filters.search}
        onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
      />
    </div>
  );
}
