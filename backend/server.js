const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read DB
const readDB = () => {
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
};

// Helper to write DB
const writeDB = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
};

// --- Contacts API ---
app.get('/api/contacts', (req, res) => {
  res.json(readDB().contacts);
});

app.post('/api/contacts', (req, res) => {
  const db = readDB();
  const newContact = { 
    ...req.body, 
    id: Date.now(), 
    lastContact: 'Just now', 
    avatar: req.body.name.charAt(0) 
  };
  db.contacts.push(newContact);
  writeDB(db);
  res.status(201).json(newContact);
});

app.delete('/api/contacts/:id', (req, res) => {
  const db = readDB();
  db.contacts = db.contacts.filter(c => c.id != req.params.id);
  writeDB(db);
  res.status(204).send();
});

// --- Leads API ---
app.get('/api/leads', (req, res) => {
  res.json(readDB().leads);
});

app.post('/api/leads', (req, res) => {
  const db = readDB();
  const newLead = { ...req.body, id: Date.now(), owner: 'Alex' };
  db.leads.push(newLead);
  writeDB(db);
  res.status(201).json(newLead);
});

app.patch('/api/leads/:id', (req, res) => {
  const db = readDB();
  const lead = db.leads.find(l => l.id == req.params.id);
  if (lead) {
    Object.assign(lead, req.body);
    writeDB(db);
    res.json(lead);
  } else {
    res.status(404).json({ error: 'Lead not found' });
  }
});

app.delete('/api/leads/:id', (req, res) => {
  const db = readDB();
  db.leads = db.leads.filter(l => l.id != req.params.id);
  writeDB(db);
  res.status(204).send();
});

// --- Tasks API ---
app.get('/api/tasks', (req, res) => {
  res.json(readDB().tasks);
});

app.post('/api/tasks', (req, res) => {
  const db = readDB();
  const newTask = { ...req.body, id: Date.now(), completed: false };
  db.tasks.push(newTask);
  writeDB(db);
  res.status(201).json(newTask);
});

app.patch('/api/tasks/:id', (req, res) => {
  const db = readDB();
  const task = db.tasks.find(t => t.id == req.params.id);
  if (task) {
    Object.assign(task, req.body);
    writeDB(db);
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.delete('/api/tasks/:id', (req, res) => {
  const db = readDB();
  db.tasks = db.tasks.filter(t => t.id != req.params.id);
  writeDB(db);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
