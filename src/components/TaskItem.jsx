export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span className={task.completed ? 'task-title completed' : 'task-title'}>
        {task.title}
      </span>
      <button type="button" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  )
}
