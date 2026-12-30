

// // Get HTML elements
// const taskInput = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const taskList = document.getElementById("taskList");

// // Add Task Function
// addBtn.addEventListener("click", function() {

//     // Get input value
//     const task = taskInput.value.trim();

//     // Check empty input
//     if (task === "") {
//         alert("Please enter a task!");
//         return;
//     }

//     // Create new list item
//     const li = document.createElement("li");

//     // Add task text
//     li.textContent = task;

//     // Add task to list
//     taskList.appendChild(li);

//     // Clear input
//     taskInput.value = "";

// });

// 
// const taskInput = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const taskList = document.getElementById("taskList");

// addBtn.addEventListener("click", function() {

//     const task = taskInput.value.trim();

//     if (task === "") {
//         alert("Please enter a task!");
//         return;
//     }

//     const li = document.createElement("li");

//     const checkbox = document.createElement("input");
//     checkbox.type = "checkbox";

//     const span = document.createElement("span");
//     span.textContent = task;

//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";

//     checkbox.addEventListener("change", function() {
//         span.style.textDecoration =
//             checkbox.checked ? "line-through" : "none";
//     });

//     deleteBtn.addEventListener("click", function() {
//         li.remove();
//     });

//     li.appendChild(checkbox);
//     li.appendChild(span);
//     li.appendChild(deleteBtn);

//     taskList.appendChild(li);

//     taskInput.value = "";

// });
const searchInput = document.getElementById("searchInput");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Get saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

    if (!task.text.toLowerCase().includes(searchInput.value.toLowerCase())) {
        return;
    } 

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// Add new task
addBtn.addEventListener("click", function() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();
});

// Show saved tasks
displayTasks();
searchInput.addEventListener("input", function() {
    displayTasks();
});
