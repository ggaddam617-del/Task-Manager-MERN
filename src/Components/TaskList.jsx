function TaskList({ tasks, deleteTask, editTask, toggleComplete }) {
  return (
    <div className="task-list">
      <h2>My Tasks</h2>

      {tasks.map((item) => (
        <div className="task-item" key={item._id}>
          <span
            style={{
              textDecoration: item.completed ? "line-through" : "none",
              color: item.completed ? "gray" : "black"
            }}
          >
            {item.name}
          </span>

          <div>
            <button onClick={() => toggleComplete(item._id)}>
              {item.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => editTask(item._id)}>
              Edit
            </button>

            <button onClick={() => deleteTask(item._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;