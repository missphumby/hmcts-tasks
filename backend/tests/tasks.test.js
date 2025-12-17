const request = require("supertest");
const app = require("../app");
const sequelize = require("../db");
const Task = require("../models/Task");

beforeAll(async () => {
  await sequelize.sync({ force: true }); 
});

afterAll(async () => {
  await sequelize.close();
});

describe("Tasks API", () => {
  let taskId;

  test("POST /api/tasks - create a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({
        title: "Test Task",
        description: "This is a test task",
        status: "pending",
        dueDate: new Date(Date.now() + 86400000)
      });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test Task");
    taskId = res.body.id;
  });

  test("POST /api/tasks - validation errors", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({
        title: "",
        status: "invalid-status",
        dueDate: "invalid-date"
      });

    expect(res.status).toBe(400);
    expect(res.body.errors).toBeDefined();
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  test("GET /api/tasks - get all tasks", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("GET /api/tasks/:id - get task by id", async () => {
    const res = await request(app).get(`/api/tasks/${taskId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(taskId);
  });

  test("PUT /api/tasks/:id - update task", async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .send({
        title: "Updated Task",
        description: "Updated description",
        status: "in-progress",
        dueDate: new Date(Date.now() + 172800000)
      });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Updated Task");
    expect(res.body.status).toBe("in-progress");
  });

  test("DELETE /api/tasks/:id - delete task", async () => {
    const res = await request(app).delete(`/api/tasks/${taskId}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Task deleted successfully");
  });

  test("GET /api/tasks/:id - task not found after delete", async () => {
    const res = await request(app).get(`/api/tasks/${taskId}`);
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Task not found");
  });
});
