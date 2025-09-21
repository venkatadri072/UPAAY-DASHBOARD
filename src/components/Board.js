import React from "react";
import Column from "./Column";

export default function Board({ onAdd }) {
  return (
    <div className="board-container">
      <Column status="todo" title="To Do" onAdd={onAdd} />
      <Column status="inprogress" title="On Progress" onAdd={onAdd} />
      <Column status="done" title="Done" onAdd={onAdd} />
    </div>
  );
}
