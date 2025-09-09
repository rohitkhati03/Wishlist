import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";

function App() {
  const [toDoInput, setToDoInput] = useState("");
  const [toDoList, setToDoList] = useState([]);

  const onToDoInputChange = (event) => {
    setToDoInput(event.target.value);
  };

  const onAddTodoClick = () => {
    if (toDoInput.trim() === "") return; // prevent empty todos
    setToDoList([
      ...toDoList,
      { id: uuidv4(), todo: toDoInput, isCompleted: false },
    ]);
    setToDoInput("");
  };

  const onDeleteChange = (id) => {
    const updatedToDoList = toDoList.filter((todo) => todo.id !== id);
    setToDoList(updatedToDoList);
  };

  const onToDoCheckChange = (id) => {
    const updatedToDoList = toDoList.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setToDoList(updatedToDoList);
  };

  return (
    <div className="app-wrapper">
      <h1>
        <strong>My WishList</strong>
      </h1>

      {/* Input row */}
      <div className="input-row">
        <input
          type="text"
          value={toDoInput}
          onChange={onToDoInputChange}
          placeholder="Enter your wish..."
        />
        <button className="add-btn" onClick={onAddTodoClick}>
          Add
        </button>
      </div>

      {/* Todo list */}
      <div className="todo-container">
        {toDoList &&
          toDoList.length > 0 &&
          toDoList.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.isCompleted ? "completed" : ""}`}
            >
              <label>
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={() => onToDoCheckChange(todo.id)}
                />
                {todo.todo}
              </label>
              <button
                className="delete-btn"
                onClick={() => onDeleteChange(todo.id)}
              >
                Delete
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;
