import React, { useState } from "react";
import "./TodoList.css"; // Import CSS file

function TodoList() {
  const [tasks, setTasks] = useState([
   
  ]);

  const [showDone, setShowDone] = useState(false);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">
        {showDone ? "✅ Done Tasks" : "📝 Undone Tasks"}
      </h2>

      <ul className="todo-list">
        {tasks
          .filter((task) => task.done === showDone)
          .map((task) => (
            <li key={task.id} className="todo-item">
              <span className={task.done ? "task-done" : ""}>{task.text}</span>
              <button
                className="toggle-btn"
                onClick={() => toggleTask(task.id)}
              >
                {task.done ? "Mark Undone" : "Mark Done"}
              </button>
            </li>
          ))}
      </ul>

      <button className="switch-btn" onClick={() => setShowDone(!showDone)}>
        {showDone ? "Show Undone" : "Show Done"}
      </button>

      <div className="add-task">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task..."
        />
        <button className="add-btn" onClick={addTask}>
          +
        </button>
      </div>
    </div>
  );
}

export default TodoList;
