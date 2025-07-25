import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Todo from "./components/todo/todo";
import Filter from "./components/filter/filter";
import { todoSlice } from "./components/todo/todoSlice";
import { v4 as uuidv4 } from "uuid";
import { todoRemainingSelector } from "./redux/selector";

function App() {
  const dispatch = useDispatch();

  const todos = useSelector(todoRemainingSelector);

  const [name, setName] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleChangeName = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  };

  const handleChangePriority = (e) => {
    console.log(e.target.value);
    setPriority(e.target.value);
  };

  const handleAddTodo = () => {
    dispatch(
      todoSlice.actions.addTodo({
        id: uuidv4(),
        name: name,
        priority: priority,
        isCompleted: false,
      })
    );
    setName("");
    setPriority("Medium");
  };

  const handleCheckboxChange = (id) => {
    dispatch(todoSlice.actions.toggleTodo(id));
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#eaeaea",
      }}
    >
      <form
        style={{
          width: "100%",
          maxWidth: 500,
          padding: 20,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f9f9f9",
          borderRadius: 10,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#333" }}>📝 Todo App</h1>

        <div
          style={{
            display: "flex",
            gap: 10,
            marginBottom: 16,
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Add new task..."
            value={name}
            onChange={handleChangeName}
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
            }}
          />
          <select
            value={priority}
            onChange={handleChangePriority}
            style={{
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
            }}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button
            type="button"
            onClick={handleAddTodo}
            style={{
              padding: "10px 16px",
              borderRadius: 5,
              border: "none",
              backgroundColor: "#4CAF50",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        <div style={{ marginBottom: 20 }}>
          <Filter />
        </div>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <h4 style={{ marginBottom: "10px" }}>Todo list</h4>
          {todos.map((todo) => (
            <li key={todo.id} style={{ marginBottom: 8 }}>
              <Todo
                name={todo.name}
                priority={todo.priority}
                isCompleted={todo.isCompleted}
                onToggle={() => handleCheckboxChange(todo.id)}
              />
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}

export default App;
