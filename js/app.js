let tasks = loadTasks();
let currentFilter = "all";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    tasks.push({
        id: generateId(),
        text: text,
        completed: false
    });

    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
    input.value = "";
});

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
}

function toggleTask(id) {
    tasks.forEach(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
    });
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt("Edit task", task.text);
    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks(tasks);
        renderTasks(tasks, currentFilter);
    }
}

/* Filters */
document.querySelectorAll(".filters button").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks(tasks, currentFilter);
    });
});

/* Clear completed */
document.getElementById("clearCompleted").addEventListener("click", () => {
    tasks = tasks.filter(t => !t.completed);
    saveTasks(tasks);
    renderTasks(tasks, currentFilter);
});

/* Theme toggle */
document.getElementById("toggleTheme").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

renderTasks(tasks, currentFilter);
