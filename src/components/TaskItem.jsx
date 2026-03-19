export default function TaskItem({ task, onToggle, onRemove }) {
  const { id, title, category, minutes, priority, done } = task;

  return (
    <li className="listItem">
      <label className="checkRow">
        <input type="checkbox" checked={done} onChange={() => onToggle(id)} />
        <span className={done ? "done" : ""}>
          {title} <span className="meta">({category} • {minutes}m • {priority})</span>
        </span>
      </label>

      <button className="btn btnDanger" type="button" onClick={() => onRemove(id)}>
        Delete
      </button>
    </li>
  );
}