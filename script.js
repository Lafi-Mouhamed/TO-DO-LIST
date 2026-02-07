const inputField = document.getElementById("input");
const displayArea = document.getElementById("task-list");

function addTask() {
    if (inputField.value === '') {
        alert("Please enter a task.");
    } else {
        const li = document.createElement("li");
        li.innerHTML = inputField.value;
        displayArea.appendChild(li);

        const span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputField.value = "";
    saveTasks();
}

displayArea.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveTasks();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveTasks();
    }
}, false);

function saveTasks() {
    localStorage.setItem("tasks", displayArea.innerHTML);
}

function loadTasks() {
    if (localStorage.getItem("tasks")) {
        displayArea.innerHTML = localStorage.getItem("tasks");
    }
}

loadTasks();
