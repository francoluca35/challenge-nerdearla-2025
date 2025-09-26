const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Base de datos simple en JSON
const DB_FILE = 'tasks.json';

// Inicializar base de datos
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ tasks: [], notifications: [] }));
}

function readDB() {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// API Routes
app.get('/api/tasks', (req, res) => {
    const db = readDB();
    res.json(db.tasks);
});

app.post('/api/tasks', (req, res) => {
    console.log('POST /api/tasks - Body:', req.body);
    const db = readDB();
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        steps: req.body.steps,
        schedule: req.body.schedule,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    db.tasks.push(newTask);
    writeDB(db);
    console.log('Nueva tarea creada:', newTask);
    res.json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
    const db = readDB();
    const taskIndex = db.tasks.findIndex(t => t.id == req.params.id);
    if (taskIndex !== -1) {
        db.tasks[taskIndex] = { ...db.tasks[taskIndex], ...req.body };
        writeDB(db);
        res.json(db.tasks[taskIndex]);
    } else {
        res.status(404).json({ error: 'Tarea no encontrada' });
    }
});

app.delete('/api/tasks/:id', (req, res) => {
    const db = readDB();
    db.tasks = db.tasks.filter(t => t.id != req.params.id);
    writeDB(db);
    res.json({ success: true });
});

app.get('/api/notifications', (req, res) => {
    const db = readDB();
    res.json(db.notifications);
});

// Sistema de automatización con cron
cron.schedule('* * * * *', () => {
    const db = readDB();
    const now = new Date();
    
    db.tasks.forEach(task => {
        if (task.status === 'pending' && task.schedule) {
            const [hours, minutes] = task.schedule.split(':');
            const taskTime = new Date();
            taskTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            
            if (Math.abs(now - taskTime) < 60000) { // Dentro de 1 minuto
                const notification = {
                    id: Date.now(),
                    taskId: task.id,
                    message: `Es hora de realizar: ${task.title}`,
                    timestamp: now.toISOString()
                };
                db.notifications.push(notification);
                writeDB(db);
            }
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});