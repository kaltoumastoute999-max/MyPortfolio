import { useState } from "react";

export default function Book() {
  const [text, setText] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = () => {
    if (text.trim() !== "") {
      setTodo([...todo, text]);
      setText("");
    }
  };

  const deleteTodo = (index) => {
    setTodo(todo.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        border: "2px solid #6f4e37",
        borderRadius: "10px",
        backgroundColor: "#f3e8e0",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      }}
    >
      <h3 style={{ textAlign: "center", color: "#6f4e37" }}>To Do List</h3>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          value={text}
          placeholder="Enter the task"
          onChange={(e) => setText(e.target.value)}
          style={{ flex: 1, padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          onClick={addTodo}
          style={{
            padding: "8px 15px",
            backgroundColor: "#6f4e37",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todo.map((item, index) => (
          <li
            key={index}
            style={{
              backgroundColor: "#fff",
              padding: "10px",
              marginBottom: "8px",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            {item}
            <button
              onClick={() => deleteTodo(index)}
              style={{
                backgroundColor: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
