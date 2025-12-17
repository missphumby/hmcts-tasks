import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "../TaskForm/TaskForm";
import styles from "./TaskPage.module.css";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  // Fetch all tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Create or Update task
  const handleSave = async (taskData) => {
    try {
      if (editingTask) {
        // Update
        const res = await axios.put(
          `http://localhost:5000/api/tasks/${editingTask.id}`,
          taskData
        );
        setTasks((prev) =>
          prev.map((t) => (t.id === editingTask.id ? res.data : t))
        );
        setEditingTask(null);
      } else {
        // Create
        const res = await axios.post("http://localhost:5000/api/tasks", taskData);
        setTasks((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.error(err);
      alert("Error saving task");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting task");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task);
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingTask(null);
  };

  return (
    <div className={styles.taskcontainer}>
      <div className={styles.topform}>
        <TaskForm
          key={editingTask ? editingTask.id : "new"} 
          onSave={handleSave}
          task={editingTask}
          onCancel={handleCancel}
        />
      </div>
      <div className="tasks">
       <h2>Tasks</h2> 
      <div className={styles.taskList}>
        {tasks.length === 0 && <p>No tasks yet.</p>}
        {tasks.map((task) => (
          <div key={task.id} className={styles.taskCard}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <p>Due: {new Date(task.dueDate).toLocaleString()}</p>
            <div className={styles.buttons}>
              <button onClick={() => handleEdit(task)}>Edit</button>
              <button onClick={() => handleDelete(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
