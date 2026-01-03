import { useState, useEffect } from "react";

function TaskForm({ addTask, taskToEdit, updateTask }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setTime(taskToEdit.time);
    }
  }, [taskToEdit]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title || !time) return;

    if (taskToEdit) {
      updateTask({
        ...taskToEdit,
        title,
        time: Number(time)
      });
    } else {
      addTask({
        id: Date.now(),
        title,
        time: Number(time),
        completed: false
      });
    }

    setTitle("");
    setTime("");
  };

  return (
    <form className="card card-body mb-3" onSubmit={submitHandler}>
      <h5>{taskToEdit ? "Edit Task" : "Add New Task"}</h5>

      <input
        className="form-control mb-2"
        placeholder="Task Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        className="form-control mb-2"
        placeholder="Time Spent (minutes)"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button className="btn btn-primary">
        {taskToEdit ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
