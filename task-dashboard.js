function togglePrimary() {
  document.getElementById('primaryPanel').classList.toggle('collapsed');
}

function toggleSecondary() {
  const secondary = document.getElementById('secondaryPanel');

  if (window.innerWidth <= 768) {
    secondary.classList.toggle('show');
  } else {
    secondary.classList.toggle('collapsed');
  }
}

function openSecondary() {
  const secondary = document.getElementById('secondaryPanel');
  secondary.classList.remove('collapsed');
  secondary.classList.add('show');
}

const taskData = {
  Today: [],
  Upcoming: [],
  Completed: []
};

let currentView = 'All';
let tempTaskTitle = '';

function loadTasks(type) {
  currentView = type;
  const panel = document.getElementById('taskPanel');

  panel.innerHTML = `
    <button class="mobile-back" onclick="openSecondary()">☰ Menu</button>
    <h2>${type} Tasks</h2>
  `;

  let tasks = [];

  if (type === 'All') {
    tasks = [
      ...taskData.Today.map(t => ({ text: t, cat: 'Today' })),
      ...taskData.Upcoming.map(t => ({ text: t, cat: 'Upcoming' })),
      ...taskData.Completed.map(t => ({ text: t, cat: 'Completed' }))
    ];
  } else {
    tasks = taskData[type].map(t => ({ text: t, cat: type }));
  }

  tasks.forEach((task, index) => {
    panel.innerHTML += `
      <div class="task">
        <div>${task.text}</div>
        <div style="margin-top:8px; display:flex; gap:8px;">
          ${task.cat !== 'Completed'
            ? `<button onclick="markCompleted('${task.cat}', ${index})">✔</button>`
            : ''}
          <button onclick="editTask('${task.cat}', ${index})">✏</button>
          <button onclick="deleteTask('${task.cat}', ${index})">🗑</button>
        </div>
      </div>
    `;
  });

  if (window.innerWidth <= 768) {
    document.getElementById('secondaryPanel').classList.remove('show');
  }
}

function addTask() {
  const title = prompt('Enter task name');
  if (!title) return;

  tempTaskTitle = title;
  document.getElementById('categoryPopup').style.display = 'flex';
}

function saveTask() {
  const category = document.getElementById('categoryDropdown').value;

  taskData[category].push(tempTaskTitle);
  tempTaskTitle = '';

  document.getElementById('categoryPopup').style.display = 'none';
  loadTasks(category);
}

function deleteTask(category, index) {
  taskData[category].splice(index, 1);
  loadTasks(currentView);
}

function editTask(category, index) {
  const updated = prompt('Edit task', taskData[category][index]);
  if (!updated) return;

  taskData[category][index] = updated;
  loadTasks(currentView);
}

function markCompleted(category, index) {
  const task = taskData[category][index];
  taskData[category].splice(index, 1);
  taskData.Completed.push(task);
  loadTasks(currentView);
}

function searchTasks(query) {
  const panel = document.getElementById('taskPanel');
  const q = query.trim().toLowerCase();

  if (!q) {
    loadTasks(currentView);
    return;
  }

  panel.innerHTML = `
    <button class="mobile-back" onclick="openSecondary()">☰ Menu</button>
    <h2>Search Results</h2>
  `;

  const allTasks = [
    ...taskData.Today.map(t => ({ text: t, cat: 'Today' })),
    ...taskData.Upcoming.map(t => ({ text: t, cat: 'Upcoming' })),
    ...taskData.Completed.map(t => ({ text: t, cat: 'Completed' }))
  ];

  const results = allTasks.filter(task =>
    task.text.toLowerCase().includes(q)
  );

  if (!results.length) {
    panel.innerHTML += `<div class="task">No matching tasks</div>`;
    return;
  }

  results.forEach(task => {
    panel.innerHTML += `
      <div class="task">
        ${task.text}
        <small style="opacity:0.6">(${task.cat})</small>
      </div>
    `;
  });
}

function toggleTheme() {
  document.body.classList.toggle('dark');
}

