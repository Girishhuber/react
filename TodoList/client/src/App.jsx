import "./App.css";
import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState([
    { id: 1, text: "Read books", isComplete: false },
    { id: 2, text: "Play Games", isComplete: false },
  ]);

  // Add new task
  const addList = () => {
    if (!todo.trim()) return; // prevent empty tasks
    const newTodo = {
      id: Date.now(), // unique id
      text: todo,
      isComplete: false,
    };
    setList([...list, newTodo]);
    setTodo(""); // clear input
  };

  // Delete task
  const deleteTask = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setList(
      list.map((item) =>
        item.id === id ? { ...item, isComplete: !item.isComplete } : item
      )
    );
  };

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>

      <div className="input-search">
        <input
          type="text"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          placeholder="Enter task"
        />
        <button className="addbtn" onClick={addList}>
          Add Task
        </button>
      </div>

      <div className="mylist">
        {list.length === 0 ? (
          <p>No tasks yet 🎉</p>
        ) : (
          list.map((item) => (
            <div className="items" key={item.id}>
              <h2
                onClick={() => toggleComplete(item.id)}
                style={{
                  textDecoration: item.isComplete ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {item.text}
              </h2>
              <span className="close" onClick={() => deleteTask(item.id)}>
                &times;
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
