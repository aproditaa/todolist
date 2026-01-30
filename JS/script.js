let tasks = JSON.parse(localStorage.getItem('my Tasks')) || [];
let currentPriority = 'low';

function getPriorityColor(p) {
    if (p === 'high') return 'border-red-500';
    if (p === 'medium') return 'border-yellow-500';
    return 'border-green-500';
}

function saveAndRender() {
    localStorage.setItem('my Tasks', JSON.stringify(tasks));
    renderTasks();
}

function setPriority(level){
    currentPriority = level;
    const buttons = document.querySelectorAll('.priority-btn');

    buttons.forEach(btn => {
        btn.classList.remove('bg-red-500', 'bg-yellow-500', 'bg-green-500', 'text-white');

        if (btn.id === 'btn-high') btn.classList.add('text-red-500');
        if (btn.id === 'btn-medium') btn.classList.add('text-yellow-500');
        if (btn.id === 'btn-low') btn.classList.add('text-green-500');
});

    const activeBtn = document.getElementById(`btn-${level}`);
    if (activeBtn) {
        const colorClasses = {
            high: 'bg-red-500',
            medium: 'bg-yellow-500',
            low: 'bg-green-500',
        };
       activeBtn.classList.remove('text-red-500', 'text-yellow-500', 'text-green-500'); 
       activeBtn.classList.add(colorClasses[level], 'text-white');
    }
}

function renderTasks() {
    const todoList = document.getElementById('todo-list');
    const doneList = document.getElementById('done-list');
    const overdueList = document.getElementById('overdue-list');

    if (!todoList || !doneList || !overdueList) return;

    todoList.innerHTML = '';
    doneList.innerHTML = '';
    overdueList.innerHTML = '';

    const today = new Date().toISOString().split('T')[0];

    tasks.forEach(task => {
        const taskEl = document.createElement('div');
        taskEl.className = `p-4 bg-white rounded-xl shadow-sm border-l-4 ${getPriorityColor(task.priority)} flex justify-between items-center group mb-3 transtion-all`;

        const isDone = task.status === 'done';
        const checkBtn = isDone ? '' : `<button onclick="toggleDone(${task.id})" class="hover:scale-125 transition cursor-pointer">✅</button>`;

        taskEl.innerHTML = `
            <div class="flex-1">
                <p class="text-sm font-bold text-slate-700 ${isDone ? 'line-through opacity-50' : ''}">${task.text}</p>
                <p class="text-[10px] text-slate-400 font-black uppercase mt-1">${task.date} • ${task.priority}</p>
            </div>
            <div class="flex gap-2">
                ${checkBtn}
                <button onclick="deleteSingleTask(${task.id})" class="text-slate-300 hover:text-red-500 transition-all font-bold px-2 cursor-pointer">✕</button>
            </div>
        `;

        if (isDone) {
            doneList.appendChild(taskEl);
        } else if (task.date < today) {
            overdueList.appendChild(taskEl);
        } else {
            todoList.appendChild(taskEl);
        }
    });
    
    updateCounters();
}

function addTask() {
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('task-date');

    if (!taskInput || !dateInput || !taskInput.value.trim() || !dateInput.value) {
        alert("Isi tugas dan tanggalnya dulu ya!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskInput.value,
        date: dateInput.value,
        priority: currentPriority,
        status: 'active'
    };

    tasks.push(newTask);
    saveAndRender();
    
    taskInput.value = '';
    dateInput.value = '';
    setPriority('low');
}

function toggleDone(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, status: 'done' } : t);
    saveAndRender();
}

function deleteSingleTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function deleteAllTasks() {
    if (confirm("Hapus semua misi yang ada?")) {
        tasks = [];
        saveAndRender();
    }
}

function updateCounters() {
    const today = new Date().toISOString().split('T')[0];
    const todoEl = document.getElementById('todo-count');
    const doneEl = document.getElementById('done-count');
    const overdueEl = document.getElementById('overdue-count');

    if (todoEl) todoEl.innerText = tasks.filter(t => t.status === 'active' && t.date >= today).length + ' Tasks';
    if (doneEl) doneEl.innerText = tasks.filter(t => t.status === 'done').length + ' Tasks';
    if (overdueEl) overdueEl.innerText = tasks.filter(t => t.status === 'active' && t.date < today).length + ' Tasks';
}

function updateDateTime() {
    const dayEl = document.getElementById('current-day');
    const dateEl = document.getElementById('current-date');
    if (dayEl && dateEl) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dayEl.innerText = now.toLocaleDateString('id-ID', { weekday: 'long' });
        dateEl.innerText = now.toLocaleDateString('id-ID', options);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateDateTime();
    renderTasks();
    setPriority('low'); 
});
