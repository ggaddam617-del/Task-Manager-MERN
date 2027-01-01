import { useState, useEffect } from "react";
import axios from "axios";

import Header from "./Components/Header";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";

import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function getErrorMessage(error, fallback) {
  if (error.response) {
    const { status, data } = error.response;

    if (status >= 400 && status < 500 && data?.message) {
      return data.message;
    }

    if (status >= 500) {
      return "Something went wrong. Please try again.";
    }

    return fallback;
  }

  return "Cannot connect to server. Please make sure the backend is running.";
}

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  // Get all tasks
  async function fetchTasks() {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
      setError("");
    } catch (error) {
      console.error("Fetch Error:", error);
      setError(
        getErrorMessage(
          error,
          "Cannot connect to server. Please make sure the backend is running."
        )
      );
    }
  }

  // Load tasks when application starts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  async function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        name: task,
      });

      setTasks([...tasks, response.data]);
      setTask("");
      setError("");
    } catch (error) {
      console.error("Add Error:", error);
      setError(getErrorMessage(error, "Cannot connect to server."));
    }
  }

  // Delete Task
  async function deleteTask(id) {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTasks(tasks.filter((item) => item._id !== id));
      setError("");
    } catch (error) {
      console.error("Delete Error:", error);
      setError(getErrorMessage(error, "Cannot connect to server."));
    }
  }

  // Edit Task
  async function editTask(id) {
    const oldTask = tasks.find((item) => item._id === id);

    const updatedTask = prompt(
      "Enter updated task:",
      oldTask.name
    );

    if (updatedTask === null || updatedTask.trim() === "") {
      return;
    }

    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        name: updatedTask,
      });

      setTasks(
        tasks.map((item) =>
          item._id === id ? response.data : item
        )
      );

      setError("");
    } catch (error) {
      console.error("Edit Error:", error);
      setError(getErrorMessage(error, "Cannot connect to server."));
    }
  }

  // Mark Completed / Undo
  async function toggleComplete(id) {
    try {
      const response = await axios.patch(
        `${API_URL}/${id}/complete`
      );

      setTasks(
        tasks.map((item) =>
          item._id === id ? response.data : item
        )
      );

      setError("");
    } catch (error) {
      console.error("Complete Error:", error);
      setError(getErrorMessage(error, "Cannot connect to server."));
    }
  }

  return (
    <div className="container">
      <Header />

      {error && (
        <div className="error-banner" role="alert">
          ⚠ {error}

          <button
            onClick={() => setError("")}
            className="error-dismiss"
          >
            ×
          </button>
        </div>
      )}

      <TaskForm
        task={task}
        setTask={setTask}
        addTask={addTask}
      />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        editTask={editTask}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;