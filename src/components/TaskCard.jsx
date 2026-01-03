function TaskCard({ task, toggleTask, deleteTask, editTask }) {
  return (
    <div className="card mb-2">
      <div className="card-body">
        <h6 className={task.completed ? "text-decoration-line-through" : ""}>
          {task.title}
        </h6>

        <p className="mb-1">Time: {task.time} mins</p>

        <div className="d-flex gap-2">
          <button
            className={`btn btn-sm ${
              task.completed ? "btn-success" : "btn-outline-primary"
            }`}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? "Completed" : "Mark Complete"}
          </button>

          <button
            className="btn btn-sm btn-warning"
            onClick={() => editTask(task)}
          >
            Edit
          </button>

          <button
            className="btn btn-sm btn-danger"
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
