import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");

  const addTask = async () => {
    if (!task) return;

    await fetch("http://localhost:5000/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });

    alert("Task added!");
    setTask("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Todo List (Add Only)</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "8px", borderRadius: "5px", marginRight: "10px" }}
      />
      <button onClick={addTask} style={{ padding: "8px 12px", borderRadius: "5px" }}>
        Add
      </button>
    </div>
  );
}

export default App;
