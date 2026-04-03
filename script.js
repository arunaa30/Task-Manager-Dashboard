let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <span>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </span>
        `;

        list.appendChild(li);
    });
}

// Add task
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Enter a task");
        return;
    }

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    displayTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Edit task
function editTask(index) {
    let newTask = prompt("Edit task:", tasks[index]);
    if (newTask !== null) {
        tasks[index] = newTask;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        displayTasks();
    }
}

// Search task
function searchTask() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let listItems = document.querySelectorAll("#taskList li");

    listItems.forEach(item => {
        if (item.textContent.toLowerCase().includes(search)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}

// Load tasks on page load
displayTasks();