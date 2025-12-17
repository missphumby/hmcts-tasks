const express = require("express");
const sequelize = require("./db");
const taskRoutes = require("./routes/tasks");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());


const PORT = 5000;

async function startServer() {
  try {
    await sequelize.sync(); 
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Unable to connect to DB:", err);
  }
}

startServer();

// Routes
app.use("/api/tasks", taskRoutes);
app.get("/", (req, res) => {
  res.send("Welcome to the HMCTS Task Management API");
});

module.exports = app;
