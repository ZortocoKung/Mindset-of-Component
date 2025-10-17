"use client";
import { useState } from "react";

export default function TodoPage() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([
    { text: "Sleep", completed: false },
    { text: "Join React class", completed: true },
    { text: "Do react homework", completed: false },
  ]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>Todo List App</h1>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Enter a new task.."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "6px", width: "60%", marginRight: "8px" }}
        />
        <button onClick={handleAdd} style={{ padding: "6px 12px" }}>
          Add
        </button>
      </div>
      <ul style={{ paddingLeft: "20px", textAlign: "left", maxWidth: "400px", margin: "0 auto" }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginBottom: "8px", listStyle: "disc" }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(index)}
              style={{ marginRight: "8px" }}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
