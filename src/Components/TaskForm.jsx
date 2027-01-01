import { useState } from "react";

function TaskForm({ task, setTask, addTask }) {
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setTask(e.target.value);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") {
      setError("Please enter a task name");
    } else {
      setError("");
      addTask();
    }
  };

  return (
    <div className="task-form">
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={handleChange}
      />
      <div className="task-form-error" style={{ color: "#d93025", marginTop: "8px", fontSize: "14px" }}>
        {error}
      </div>
      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}

export default TaskForm;