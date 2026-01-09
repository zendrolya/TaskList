import { useState } from "react";
import CompletedTaskList from "./CompletedTaskList";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [sortType, setSortType] = useState("date"); // priority
  const [sortOrder, setSortOrder] = useState("asc"); // desc
  const [openSection, setOpenSection] = useState({
    taskForm: false,
    taskList: true,
    completedTaskList: true,
  });

  function toggleSection(section) {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  }

  function addTask(task) {
    setTasks([...tasks, { ...task, completed: false, id: Date.now() }]);
  }

  function deleteTask(id) {
    const agree = confirm("Вы уверены, что хотите удалить задание?");
    if (agree) setTasks(tasks.filter((task) => task.id !== id));
  }

  function completeTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task
      )
    );
  }

  function sortTask(tasks) {
    return [...tasks].sort((a, b) => {
      if (sortType === "priority") {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return sortOrder === "asc"
          ? priorityOrder[a.priority] - priorityOrder[b.priority]
          : priorityOrder[b.priority] - priorityOrder[a.priority];
      } else {
        return sortOrder === "asc"
          ? new Date(a.deadline) - new Date(b.deadline)
          : new Date(b.deadline) - new Date(a.deadline);
      }
    });
  }

  function toggleSortOrder(type) {
    if (sortType === type) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortType(type);
      setSortOrder("asc");
    }
  }

  const activeTasks = sortTask(tasks.filter((task) => !task.completed));
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="app">
      <div className="task-container">
        <h2>Добавить задачу:</h2>
        <button
          className={`close-button ${openSection.taskForm ? "open" : ""}`}
          onClick={() => toggleSection("taskForm")}
        >
          +
        </button>
        {openSection.taskForm && <TaskForm addTask={addTask} />}
      </div>
      <div className="task-container">
        <h2>Задачи:</h2>
        <button
          className={`close-button ${openSection.taskList ? "open" : ""}`}
          onClick={() => toggleSection("taskList")}
        >
          +
        </button>
        <div className="sort-controls">
          <button
            className={`sort-button ${sortType === "date" ? "active" : ""}`}
            onClick={() => toggleSortOrder("date")}
          >
            По дате{" "}
            {sortType === "date" && (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
          <button
            className={`sort-button ${sortType === "priority" ? "active" : ""}`}
            onClick={() => toggleSortOrder("priority")}
          >
            По приоритетам{" "}
            {sortType === "priority" &&
              (sortOrder === "asc" ? "\u2191" : "\u2193")}
          </button>
        </div>
        {openSection.taskList && (
          <TaskList
            activeTasks={activeTasks}
            deleteTask={deleteTask}
            completeTask={completeTask}
          />
        )}
      </div>
      <div className="completed-task-container">
        <h2>Выполненные задачи:</h2>
        <button
          className={`close-button ${
            openSection.completedTaskList ? "open" : ""
          }`}
          onClick={() => toggleSection("completedTaskList")}
        >
          +
        </button>
        {openSection.completedTaskList && (
          <CompletedTaskList
            deleteTask={deleteTask}
            completedTasks={completedTasks}
          />
        )}
      </div>
      <footer className="footer">
        <p>
          Используемые технологии и концепции React: React, JSX, props,
          useState, компоненты, условный рендеринг, методы обработки массивов
          (map, filter), обработчик событий.
        </p>
      </footer>
    </div>
  );
}

export default App;
