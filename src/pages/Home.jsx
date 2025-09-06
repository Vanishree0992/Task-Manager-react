import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import TaskList from "../components/TaskList";

const Home = () => {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleAddTask = () => {
    if (!title) return;
    if (editingId !== null) {
      setTasks(tasks.map(t => t.id === editingId ? { ...t, title, description } : t));
      setEditingId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), title, description }]);
    }
    setTitle(""); setDescription("");
  };

  const handleDelete = (id) => setTasks(tasks.filter(t => t.id !== id));

  const handleEdit = (id) => {
    const task = tasks.find(t => t.id === id);
    setTitle(task.title);
    setDescription(task.description);
    setEditingId(id);
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Task Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button className="primary" onClick={handleAddTask}>
        {editingId ? "Update Task" : "Add Task"}
      </button>
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
};

export default Home;
