import { useState, useEffect } from "react";

const Task = ({ task, onDelete, onEdit }) => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTime(prev => prev + 1), 1000);
    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="task-card">
      <div className="task-header">
        <strong>{task.title}</strong>
        <div>
          <button className="primary" onClick={() => onEdit(task.id)}>Edit</button>
          <button className="danger" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      </div>
      <p>{task.description}</p>
      <div className="task-timer">Timer: {time}s</div>
    </div>
  );
};

export default Task;
