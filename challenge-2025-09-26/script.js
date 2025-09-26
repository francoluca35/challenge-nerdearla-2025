class LabTaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('labTasks')) || [];
        this.init();
    }

    init() {
        this.renderTasks();
        this.setupEventListeners();
        setInterval(() => this.checkNotifications(), 60000); // Check every minute
    }

    setupEventListeners() {
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });
    }

    addTask() {
        const title = document.getElementById('taskTitle').value;
        const stepsText = document.getElementById('taskSteps').value;
        const schedule = document.getElementById('taskSchedule').value;

        const steps = stepsText.split('\n').filter(step => step.trim());

        const newTask = {
            id: Date.now(),
            title,
            steps,
            schedule,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        this.tasks.push(newTask);
        this.saveTasks();
        document.getElementById('taskForm').reset();
        this.renderTasks();
        this.showNotification('Tarea agregada correctamente');
    }

    saveTasks() {
        localStorage.setItem('labTasks', JSON.stringify(this.tasks));
    }

    renderTasks() {
        const container = document.getElementById('tasksList');
        
        if (this.tasks.length === 0) {
            container.innerHTML = '<p>No hay tareas programadas</p>';
            return;
        }

        container.innerHTML = this.tasks.map(task => `
            <div class="task-card ${task.status === 'completed' ? 'task-completed' : ''}">
                <div class="task-header">
                    <div class="task-title">${task.title}</div>
                    <div class="task-schedule">${task.schedule}</div>
                </div>
                <div class="task-steps">
                    <strong>Pasos:</strong>
                    <ol>
                        ${task.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
                <div class="task-actions">
                    ${task.status !== 'completed' ? 
                        `<button class="btn-small btn-complete" onclick="taskManager.completeTask(${task.id})">
                            Completar
                        </button>` : 
                        '<span style="color: #48bb78; font-weight: 600;">✓ Completada</span>'
                    }
                    <button class="btn-small btn-delete" onclick="taskManager.deleteTask(${task.id})">
                        Eliminar
                    </button>
                </div>
            </div>
        `).join('');
    }

    completeTask(id) {
        const taskIndex = this.tasks.findIndex(t => t.id === id);
        if (taskIndex !== -1) {
            this.tasks[taskIndex].status = 'completed';
            this.saveTasks();
            this.renderTasks();
            this.showNotification('Tarea completada');
        }
    }

    deleteTask(id) {
        if (confirm('¿Eliminar esta tarea?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveTasks();
            this.renderTasks();
            this.showNotification('Tarea eliminada');
        }
    }

    checkNotifications() {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        this.tasks.forEach(task => {
            if (task.status === 'pending' && task.schedule === currentTime) {
                this.showNotification(`⏰ Es hora de realizar: ${task.title}`);
            }
        });
    }

    showNotification(message) {
        const container = document.getElementById('notifications');
        container.textContent = message;
        container.className = 'notifications show';
        
        setTimeout(() => {
            container.classList.remove('show');
        }, 5000);
    }
}

// Initialize the application
const taskManager = new LabTaskManager();