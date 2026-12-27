
const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskCategory = document.getElementById("task-category");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("capstoneTasks") || "[]");
let editingTaskId = null;

function saveTasks() {
  localStorage.setItem("capstoneTasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    taskList.textContent = "No tasks yet. Add your first task!";
    return;
  }

  tasks.forEach(task => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h4");
    title.textContent = task.title;

    const category = document.createElement("p");
    category.textContent = `Category: ${task.category}`;

    const status = document.createElement("p");
    status.textContent = `Status: ${task.completed ? "Completed" : "Pending"}`;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      taskTitle.value = task.title;
      taskCategory.value = task.category;
      editingTaskId = task.id;
      taskForm.querySelector('button[type="submit"]').textContent = "Update Task";
      taskTitle.focus();
    });

    const statusButton = document.createElement("button");
    statusButton.textContent = task.completed
      ? "Mark Pending"
      : "Mark Completed";

    statusButton.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    card.append(title, category, status, editButton, statusButton, deleteButton);
    taskList.appendChild(card);
  });
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();

  const title = taskTitle.value.trim();

  if (!title) return;

  if (editingTaskId !== null) {
    const task = tasks.find(item => item.id === editingTaskId);
    if (task) {
      task.title = title;
      task.category = taskCategory.value;
    }
    editingTaskId = null;
    taskForm.querySelector('button[type="submit"]').textContent = "Add Task";
  } else {
    tasks.push({
      id: Date.now(),
      title,
      category: taskCategory.value,
      completed: false
    });
  }

  saveTasks();
  renderTasks();
  taskForm.reset();
});

renderTasks();

const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("login-message");
const logoutButton = document.getElementById("logout-button");

function updateLoginUI() {
  const savedUser = localStorage.getItem("capstoneUser");

  loginForm.hidden = Boolean(savedUser);
  logoutButton.hidden = !savedUser;

  loginMessage.textContent = savedUser
    ? `Welcome, ${savedUser}!`
    : "Please log in to continue.";
}

loginForm.addEventListener("submit", event => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    loginMessage.textContent = "Please enter both fields.";
    return;
  }

  // Demo authentication only — not secure production authentication.
  localStorage.setItem("capstoneUser", username);

  passwordInput.value = "";
  loginForm.reset();
  updateLoginUI();
});

logoutButton.addEventListener("click", () => {
  localStorage.removeItem("capstoneUser");
  updateLoginUI();
});

updateLoginUI();
