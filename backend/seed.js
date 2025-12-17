const Task = require("./models/Task");

async function seedTasks() {
  const count = await Task.count();

  if (count === 0) {
    await Task.bulkCreate([
      {
        title: "Welcome Task",
        description: "This is your first task",
        status: "pending",
        dueDate: new Date(Date.now() + 86400000),
      },
      {
        title: "Second Task",
        description: "Another example task",
        status: "pending",
        dueDate: new Date(Date.now() + 172800000),
      },
    ]);
    console.log("Seeded initial tasks");
  }
}

module.exports = seedTasks;
