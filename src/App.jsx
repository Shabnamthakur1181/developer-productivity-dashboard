import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ProductivityChart from "./components/ProductivityChart";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (task) => {
    setTaskToEdit(task);
  };

  const updateTask = (updatedTask) => {
    setTasks(
      tasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
    setTaskToEdit(null);
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
  <Dashboard tasks={tasks} />

  <ProductivityChart tasks={tasks} />

  <TaskForm
    addTask={addTask}
    taskToEdit={taskToEdit}
    updateTask={updateTask}
  />

  <TaskList
    tasks={tasks}
    toggleTask={toggleTask}
    deleteTask={deleteTask}
    editTask={editTask}
  />
</div>

      
    </>
  );
}

export default App;
