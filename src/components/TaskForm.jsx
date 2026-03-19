import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;

    onAdd(value);
    setText("");
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Add a task (e.g., "Read 10 pages")'
      />
      <button className="btn btnPrimary" type="submit">
        Add
      </button>
    </form>
  );
}