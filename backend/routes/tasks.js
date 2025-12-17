const express = require("express");
const Task = require("../models/Task");
const validateTask = require("../validation");
const router = express.Router();

// Create Task
router.post("/", validateTask, async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title || !status || !dueDate) {
      return res.status(400).json({ error: "Title, status & dueDate are required" });
    }

    const task = await Task.create({ title, description, status, dueDate });
    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Read all Tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.findAll();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Read one Task by ID
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update Task
router.put("/:id", validateTask, async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    const { title, description, status, dueDate } = req.body;
    await task.update({ title, description, status, dueDate });
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete Task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    await task.destroy();
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
