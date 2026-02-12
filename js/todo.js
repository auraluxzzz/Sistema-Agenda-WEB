let tasks = [];
let editingId = null;


window.addEventListener('load', () => {
    renderTasks();
});

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');
    
    const taskText = taskInput.value.trim();
    const priority = parseInt(prioritySelect.value);
    
    if (taskText === '') {
        alert('Por favor ingresa una tarea');
        return;
    }
    
    if (editingId !== null) {

        const taskIndex = tasks.findIndex(t => t.id === editingId);
        if (taskIndex !== -1) {
            tasks[taskIndex].text = taskText;
            tasks[taskIndex].priority = priority;
        }
        editingId = null;
        document.querySelector('.todo-form button').textContent = 'Agregar';
    } else {

        const newTask = {
            id: Date.now(),
            text: taskText,
            priority: priority
        };
        tasks.push(newTask);
    }
    
    taskInput.value = '';
    prioritySelect.value = '2';
    renderTasks();
}

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    

    const sortedTasks = [...tasks].sort((a, b) => a.priority - b.priority);
    
    if (sortedTasks.length === 0) {
        tasksList.innerHTML = '<div style="background: white; padding: 40px; border-radius: 10px; text-align: center; color: #666;">No hay tareas pendientes</div>';
        return;
    }
    
    tasksList.innerHTML = sortedTasks.map(task => {
        const priorityText = task.priority === 1 ? 'Alta' : task.priority === 2 ? 'Media' : 'Baja';
        
        return `
            <div class="task-item">
                <div class="task-content">
                    <h3>${task.text}</h3>
                    <span class="task-priority priority-${task.priority}">${priorityText} prioridad</span>
                </div>
                <div class="task-actions">
                    <button class="edit-btn" onclick="editTask(${task.id})">Editar</button>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    document.getElementById('taskInput').value = task.text;
    document.getElementById('prioritySelect').value = task.priority;
    editingId = id;
    
    document.querySelector('.todo-form button').textContent = 'Actualizar';
    document.getElementById('taskInput').focus();
}

function deleteTask(id) {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
    }
}


document.getElementById('taskInput')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});