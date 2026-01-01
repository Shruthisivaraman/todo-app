git init
const express = require("express");
const app = express();
const PORT = 3000;

//  JSON middleware (safe & correct)
app.use(express.json());

// In-memory storage
let tasks = [];
let nextId = 1;

// --------------------
// GET all tasks
// --------------------
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// --------------------
// CREATE a task
// --------------------
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    status: status || "pending",
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// --------------------
// UPDATE a task
// --------------------
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, description, status } = req.body;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;

  res.status(200).json(task);
});

// --------------------
// DELETE a task (NO BODY REQUIRED)
// --------------------
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const deletedTask = tasks.splice(index, 1)[0];

  res.status(200).json({
    message: "Task deleted successfully",
    deletedTask,
    remainingTasks: tasks,
  });
});

// --------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});