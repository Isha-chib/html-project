const input = document.getElementById('taskInput');
const btn = document.getElementById('addTaskBtn');
const list = document.getElementById('taskList');

const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

const renderTasks = () => {
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = t.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${t.text}</span>
      <button data-index="${i}">Delete</button>
    `;
    li.querySelector('span').addEventListener('click', () => {
      tasks[i].completed = !tasks[i].completed;
      saveAndRender();
    });
    li.querySelector('button').addEventListener('click', () => {
      tasks.splice(i, 1);
      saveAndRender();
    });
    list.appendChild(li);
  });
};

const saveAndRender = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
};

btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  input.value = '';
  saveAndRender();
});

renderTasks();