function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span>{task.text}</span>
      </label>
      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.text}`}
      >
        ✕
      </button>
    </li>
  );
}

export default TaskItem;
