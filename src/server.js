const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 8080;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// Mock Data
const projects = [
  {
    id: "1",
    title: "E-commerce Platform",
    description: "A full-featured online store with cart functionality and payment integration.",
    image: "https://placehold.co/600x400/3b82f6/ffffff?text=E-commerce+Project"
  },
  {
    id: "2",
    title: "Weather Dashboard",
    description: "Real-time weather tracking application using open-source weather APIs.",
    image: "https://placehold.co/600x400/10b981/ffffff?text=Weather+App"
  },
  {
    id: "3",
    title: "Task Manager",
    description: "A productivity tool to manage daily tasks with drag-and-drop support.",
    image: "https://placehold.co/600x400/f59e0b/ffffff?text=Task+Manager"
  }
];

const contacts = [];

// API Endpoints
app.get('/projects', (req, res) => {
  res.json(projects);
});

app.get('/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (project) {
    res.json(project);
  } else {
    res.status(404).json({ message: "Project not found" });
  }
});

app.post('/contacts', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  const newContact = { id: Date.now().toString(), name, email, message };
  contacts.push(newContact);
  console.log("New Contact Message Received:", newContact);
  res.status(201).json({ message: "Message submitted successfully", data: newContact });
});

// Fallback for SPA routing: serve index.html for all non-api routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});