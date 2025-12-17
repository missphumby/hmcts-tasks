import { useState, useEffect } from "react";
import styles from "./TaskForm.module.css";

export default function TaskForm({ onSave, task, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
    dueDate: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "pending",
        dueDate: task.dueDate || ""
      });
    }
  }, [task]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const title = form.title
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .split(" ")
      .filter(Boolean)
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join(" ");

    try {
      await onSave({ ...form, title });
      setSuccess(task ? "Task updated successfully" : "Task created successfully");
      setForm({
        title: "",
        description: "",
        status: "pending",
        dueDate: ""
      });
    } catch (err) {
      setError(err?.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>
        {task ? "Edit Task" : "Create Task"}
      </h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className={styles.input}
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        className={styles.textarea}
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className={styles.select}
      >
        <option value="pending">Pending</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>

      <input
        type="datetime-local"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
        required
        className={styles.datetime}
      />

      <div style={{ display: "flex", gap: "8px" }}>
        <button
          type="submit"
          disabled={loading}
          className={styles.button}
        >
          {loading ? "Saving..." : task ? "Update" : "Create"}
        </button>

        {task && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              borderRadius: "8px",
              padding: "12px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        )}
      </div>

      {success && <p className={styles.success}>{success}</p>}
      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}
