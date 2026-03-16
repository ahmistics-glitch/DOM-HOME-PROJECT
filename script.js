const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const totalSpan = document.getElementById("totalTasks");
const completedSpan = document.getElementById("completedTasks");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearAllBtn = document.getElementById("clearAllBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    totalSpan.textContent = `Total: ${total}`;
    completedSpan.textContent = `Completed: ${completed}`;
}

function renderTasks() {
    list.innerHTML = "";
    
    let filteredTasks = tasks;
    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        
        const taskText = document.createElement("span");
        taskText.textContent = task.text;
        taskText.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
            updateStats();
        });
        
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks = tasks.filter((_, i) => i !== tasks.indexOf(task));
            saveTasks();
            renderTasks();
            updateStats();
        });
        
        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
    
    updateStats();
}

addBtn.addEventListener("click", () => {
    const taskText = input.value.trim();
    if (taskText === "") return;
    
    tasks.push({ text: taskText, completed: false });
    saveTasks();
    renderTasks();
    input.value = "";
});

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

clearAllBtn.addEventListener("click", () => {
    if (tasks.length > 0 && confirm("Are you sure you want to clear all tasks?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

renderTasks();