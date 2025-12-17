function validateTask(req, res, next) {
  const { title, status, dueDate } = req.body;
  const errors = [];

  if (!title || title.trim() === "") {
    errors.push("Title is required");
  }

  const validStatuses = ["pending", "in-progress", "done"];
  if (!validStatuses.includes(status)) {
    errors.push("Status must be pending, in-progress, or done");
  }

  const due = new Date(dueDate);
  if (isNaN(due.getTime())) {
    errors.push("dueDate must be a valid date");
  }

  if (due < new Date()) {
    errors.push("dueDate must be in the future");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
}

module.exports = validateTask;
