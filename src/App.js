import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      { text: task, completed: false }
    ]);

    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((t, i) => i !== index);

    setTasks(newTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  return (
    <div className="container">

      <div className="todo-box">

        <h1>Todo App</h1>

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />

        <button onClick={addTask}>
          Add
        </button>

        <ul>
          {tasks.map((t, i) => (
            <li
              key={i}
              className={t.completed ? "completed" : ""}
            >
              <span onClick={() => toggleComplete(i)}>
                {t.text}
              </span>

              <button
                onClick={() => deleteTask(i)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;
