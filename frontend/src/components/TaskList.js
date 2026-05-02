export default function TaskList({ tasks, updateTask, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📝</div>
        <div className="empty-state-text">No tasks yet. Add one to get started!</div>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task._id} className={`task-item ${task.completed ? "completed" : ""}`}>
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() =>
              updateTask(task._id, { completed: !task.completed })
            }
          />
          <span className="task-text">{task.title}</span>
          <button 
            className="delete-btn"
            onClick={() => deleteTask(task._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}