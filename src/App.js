import React, { useState } from "react";
import Header from "./components/Header";
import TaskCraftItem from "./components/TaskCraftitem";
import Button from "./components/Button";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Eat", completed: false },
    { id: 2, text: "Code", completed: false },
    { id: 3, text: "Play", completed: false },
    { id: 4, text: "Study", completed: false },
    { id: 5, text: "Sleep Again", completed: false }
  ]);

  const [inputValue, setInputValue] = useState("");

  const handleAddTask = () => {
    if (inputValue.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue("");
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="task-container">
      <Header title="Task-Craft" />

      <div style={{ margin: "15px 0", display: "flex", gap: "10px", width: "100%", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="New Task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            width: "70%"
          }}
        />
      </div>

      <div onClick={handleAddTask} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <Button />
      </div>

      <div style={{ width: "100%", marginTop: "15px" }}>
        {tasks.map((task) => (
          <TaskCraftItem 
            key={task.id} 
            id={task.id}
            txt={task.text} 
            completed={task.completed} 
            onDelete={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  );
};

export default App;