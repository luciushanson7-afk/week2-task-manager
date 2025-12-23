function renderTasks(tasks, filter) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (filter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task" + (task.completed ? " completed" : "");

        const span = document.createElement("span");
        span.textContent = task.text;
        span.ondblclick = () => editTask(task.id);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onchange = () => toggleTask(task.id);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteTask(task.id);

        li.append(checkbox, span, delBtn);
        taskList.appendChild(li);
    });

    updateStats(tasks);
}

function updateStats(tasks) {
    document.getElementById("totalTasks").textContent = tasks.length;
    document.getElementById("completedTasks").textContent =
        tasks.filter(t => t.completed).length;
    document.getElementById("activeTasks").textContent =
        tasks.filter(t => !t.completed).length;
}
