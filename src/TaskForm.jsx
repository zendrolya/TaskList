import { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState();
  const [priority, setPriority] = useState("low");
  const [deadline, setDeadline] = useState();

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() && deadline) {
      addTask({ title, priority, deadline });
      setTitle("");
      setPriority("low");
      setDeadline("");
    }
  }

  return (
    <form action="" className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        value={title}
        placeholder="Название задания"
        required
        onChange={(event) => setTitle(event.target.value)}
      />
      <select
        name="priority"
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
      <input
        type="datetime-local"
        name="date"
        value={deadline}
        required
        onChange={(event) => setDeadline(event.target.value)}
      />
      <button type="submit">Добавить задание</button>
    </form>
  );
}

export default TaskForm;
