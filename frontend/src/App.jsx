import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";


const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/tasks/";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = () => {
    axios.get(API_URL).then((res) => setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (title.trim()) {
      axios.post(API_URL, { title, completed: false }).then(() => {
        fetchTasks();
        setTitle("");
      });
    }
  };

  const updateTask = (id, completed) => {
    const taskTitle = tasks.find((t) => t.id === id)?.title || "";
    axios.put(`${API_URL}${id}/`, { completed: !completed, title: taskTitle })
      .then(fetchTasks);
  };

  const deleteTask = (id) => {
    axios.delete(`${API_URL}${id}/`).then(fetchTasks);
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => updateTask(task.id, task.completed)}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
