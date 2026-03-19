import TaskItem from "./TaskItem";
import EmptyState from "./EmptyState";

export default function TaskList({ tasks, onToggleDone, onRemove }) {
  if (tasks.length === 0) {
    return <EmptyState message="No items found." />;
  }

  return (
    <ul className="list">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onToggle={onToggleDone} onRemove={onRemove} />
      ))}
    </ul>
  );
}