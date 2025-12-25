const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];
let currentId = 1;

// CREATE Task
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  const newTask = {
    id: currentId++,
    title,
    description,
    status: status || "pending"
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// READ All Tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// READ Single Task
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.status(200).json(task);
});

// UPDATE Task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, status } = req.body;
  if (!title || !description || !status) {
    return res.status(400).json({ message: "All fields are required" });
  }

  task.title = title;
  task.description = description;
  task.status = status;

  res.status(200).json(task);
});

// PARTIAL UPDATE
app.patch("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, status } = req.body;
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;

  res.status(200).json(task);
});

// DELETE Task
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});