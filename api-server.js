const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
const apiPath = path.join(__dirname, 'api', 'tasks.json');

// GET /api/tasks - Get all tasks
app.get('/api/tasks', (req, res) => {
  try {
    const data = fs.readFileSync(apiPath, 'utf8');
    const tasks = JSON.parse(data);
    res.json(tasks);
  } catch (error) {
    console.error('Error reading tasks:', error);
    res.status(500).json({ error: 'Failed to read tasks' });
  }
});

// GET /api/tasks/:id - Get task by ID
app.get('/api/tasks/:id', (req, res) => {
  try {
    const data = fs.readFileSync(apiPath, 'utf8');
    const tasks = JSON.parse(data);
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (task) {
      res.json(task);
    } else {
      res.status(404).json({ error: 'Task not found' });
    }
  } catch (error) {
    console.error('Error reading task:', error);
    res.status(500).json({ error: 'Failed to read task' });
  }
});

// POST /api/tasks - Create new task
app.post('/api/tasks', (req, res) => {
  try {
    const data = fs.readFileSync(apiPath, 'utf8');
    const tasks = JSON.parse(data);
    const newId = Math.max(...tasks.map(t => t.id), 0) + 1;
    const newTask = { ...req.body, id: newId };
    tasks.push(newTask);
    fs.writeFileSync(apiPath, JSON.stringify(tasks, null, 2));
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// PUT /api/tasks/:id - Update task
app.put('/api/tasks/:id', (req, res) => {
  try {
    const data = fs.readFileSync(apiPath, 'utf8');
    const tasks = JSON.parse(data);
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...req.body, id: parseInt(req.params.id) };
      fs.writeFileSync(apiPath, JSON.stringify(tasks, null, 2));
      res.json(tasks[index]);
    } else {
      res.status(404).json({ error: 'Task not found' });
    }
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /api/tasks/:id - Delete task
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const data = fs.readFileSync(apiPath, 'utf8');
    const tasks = JSON.parse(data);
    const filteredTasks = tasks.filter(t => t.id !== parseInt(req.params.id));
    if (filteredTasks.length < tasks.length) {
      fs.writeFileSync(apiPath, JSON.stringify(filteredTasks, null, 2));
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Task not found' });
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API server is running', port: PORT });
});

app.listen(PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
  console.log(`📝 Tasks API: http://localhost:${PORT}/api/tasks`);
});



