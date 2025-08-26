const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchBox = document.getElementById("searchBox");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addBtn.addEventListener("click", () => {
  if (taskInput.value.trim() !== "") {
    addTask(taskInput.value, dueDate.value);
    taskInput.value = "";
    dueDate.value = "";
  }
});

// Function to add task
function addTask(text, date, completed = false) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="${completed ? "completed" : ""}">
      ${text} ${date ? `(Due: ${date})` : ""}
    </span>
    <button onclick="toggleComplete(this)">✔</button>
    <button onclick="editTask(this)">✏</button>
    <button onclick="deleteTask(this)">🗑</button>
  `;
  taskList.appendChild(li);
  saveTasks();
}

// Mark task complete
function toggleComplete(btn) {
  const span = btn.parentElement.querySelector("span");
  span.classList.toggle("completed");
  saveTasks();
}

// Edit task
function editTask(btn) {
  const span = btn.parentElement.querySelector("span");
  const newText = prompt("Edit task:", span.textContent);
  if (newText) span.textContent = newText;
  saveTasks();
}

// Delete task
function deleteTask(btn) {
  btn.parentElement.remove();
  saveTasks();
}

// Filter tasks
function filterTasks(filter) {
  const tasks = document.querySelectorAll("#taskList li");
  tasks.forEach(task => {
    const isCompleted = task.querySelector("span").classList.contains("completed");
    if (filter === "all") task.style.display = "flex";
    else if (filter === "active" && isCompleted) task.style.display = "none";
    else if (filter === "completed" && !isCompleted) task.style.display = "none";
    else task.style.display = "flex";
  });
}

// Search tasks
searchBox.addEventListener("input", () => {
  const searchText = searchBox.value.toLowerCase();
  document.querySelectorAll("#taskList li").forEach(task => {
    const text = task.textContent.toLowerCase();
    task.style.display = text.includes(searchText) ? "flex" : "none";
  });
});

// Save to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.querySelector("span").classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => addTask(task.text, "", task.completed));
}
