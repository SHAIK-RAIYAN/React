import { useState } from "react";
import "./todo.css";
//UUID - for creating key
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const [tasks, setTasks] = useState([]); //array of objects - (eg : { task: "sample", id: uuidv4() })
  const [input, setInput] = useState("");

  function handleFormSubmit(e) {
    e.preventDefault();
    if (input.trim() === "") return;
    const newTask = {
      task: input,
      id: uuidv4(),
    };
    setTasks((prevTasks) => {
      return [...prevTasks, newTask];
    }); //adding new object
    setInput("");
  }

  let updateInput = (e) => {
    setInput(e.target.value);
  };

  //delete
  function deleteTask(id) {
    let newTasks = tasks.filter((task) => task.id != id);
    setTasks((prevTasks) => newTasks);
  }

  //mark as done
  function MarkAllDone() {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        return {
          ...task,
          task: task.task,
          completed: true, //adding another element in task opbject completed to track completed or not
        };
      })
    );
  }

  function taskDone(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id == id) {
          return {
            ...task,
            task: task.task,
            completed: true,
          };
        } else {
          return task;
        }
      })
    );
  }

  return (
    <>
      <div>
        <form action="#" onSubmit={handleFormSubmit}>
          <input
            type="text"
            placeholder="Enter a task"
            value={input}
            onChange={updateInput}
            style={{ padding: "0.75rem", margin: "1rem" }}
          />
          <button>Add task</button>
        </form>
      </div>

      <hr />

      <div>
        <h2>Tasks To be done</h2>
        <ol>
          {tasks.map(
            (
              task //an object
            ) => (
              //when we create some number of items we should provide each element a "Unique key" value
              <div
                style={{
                  minWidth: "3rem",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                <li
                  key={task.id}
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}>
                  {task.task}
                </li>
                <div>
                  <button
                    style={{ fontSize: "0.5rem", height: "2rem" }}
                    onClick={() => {
                      deleteTask(task.id);
                    }}>
                    🗑️
                  </button>
                  <button
                    style={{ fontSize: "0.5rem", height: "2rem" }}
                    onClick={() => {
                      taskDone(task.id);
                    }}>
                    Done✔️
                  </button>
                </div>
              </div>
            )
          )}
        </ol>
        {tasks.length > 0 && (
          <button onClick={MarkAllDone}>Mark All tasks as Done ✔️</button>
        )}
      </div>
    </>
  );
}
