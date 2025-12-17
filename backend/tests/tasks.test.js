const request = require("supertest");
const app = require("../app");
const Task = require("../models/Task");

beforeEach(async () => {
  await Task.destroy({ where: {} });
});

describe("Tasks API", () => {
  test("creates a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({
        title: "Test Task",
        status: "pending",
        dueDate: "2025-12-20T10:00"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Task");
  });

  test("gets all tasks", async () => {
    await Task.create({
      title: "Task One",
      status: "pending",
      dueDate: "2025-12-20T10:00"
    });

    const res = await request(app).get("/api/tasks");
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test("deletes a task", async () => {
    const task = await Task.create({
      title: "Delete Me",
      status: "pending",
      dueDate: "2025-12-20T10:00"
    });

    const res = await request(app).delete(`/api/tasks/${task.id}`);
    expect(res.statusCode).toBe(200);
  });
});
