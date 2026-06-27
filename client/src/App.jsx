import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [tasks, setTasks] = useState([]);
  return (
    <div className="container">
      <h1>📋 Task Tracker</h1>

      <div className="card">
        <input type="text" placeholder="Task Title" />
        <textarea placeholder="Task Description"></textarea>

        <select>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button>Add Task</button>
      </div>

      <h2>Tasks</h2>

      <div className="task">
        <h3>Learn MERN</h3>
        <p>Complete Task Tracker Project</p>
        <span>Pending</span>
      </div>
    </div>
  );
}

export default App;