const express = require("express");
const sequelize = require("./db");
const seedTasks = require("./seed");
const taskRoutes = require("./routes/tasks");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to the HMCTS Task Management API");
});

const PORT = 5000;

async function startServer() {
  try {
    // Sync database
    await sequelize.sync({ force: false }); 

    // Seed tasks
    await seedTasks();

    // Start server
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Unable to connect to DB:", err);
  }
}

startServer();

module.exports = app;
