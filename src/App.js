import React from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h1 className="title">Task Management Dashboard</h1>

      <div className="input-section">
        <TaskInput />
      </div>

      <div className="task-wrapper">
        <h2>Task Management</h2>
        <TaskList />
      </div>

    </div>
  );
}

export default App;