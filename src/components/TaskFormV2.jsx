import { useState } from "react";

export default function TaskFormV2({ onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Reading");
  const [minutes, setMinutes] = useState(25);
  const [priority, setPriority] = useState("Medium");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const cleanTitle = title.trim();
    if (!cleanTitle) return setError("Title is required.");
    if (!category) return setError("Category is required.");
    if (!priority) return setError("Priority is required.");
    if (!Number.isFinite(Number(minutes)) || Number(minutes) <= 0) {
      return setError("Minutes must be a positive number.");
    }

    setError("");

    onAdd({
      title: cleanTitle,
      category,
      minutes: Number(minutes),
      priority,
    });

    setTitle("");
    setCategory("Reading");
    setMinutes(25);
    setPriority("Medium");
  }

  return (
    <form className="formGrid" onSubmit={handleSubmit}>
      <div className="field">
        <label className="label">Task title</label>
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='e.g., "Read 10 pages"'
        />
      </div>

      <div className="field">
        <label className="label">Category</label>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Reading">Reading</option>
          <option value="Vocabulary">Vocabulary</option>
          <option value="Coding">Coding</option>
          <option value="Revision">Revision</option>
        </select>
      </div>

      <div className="field">
        <label className="label">Priority</label>
        <select className="input" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div className="field">
        <label className="label">Planned minutes</label>
        <input
          className="input"
          type="number"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          min={1}
        />
      </div>

      <div className="formActions">
        <button className="btn btnPrimary" type="submit">
          Add Task
        </button>
        {error ? <span className="error">{error}</span> : null}
      </div>
    </form>
  );
}