// creating variable for the ids
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const errorMessage = document.getElementById("error-message");
const tasksLeftText = document.getElementById("tasks-left");
const taskList = document.getElementById("task-list");

// creating Array to store task objects
let tasks = [];

// This is the Function with parameter and that will return value to validate input
function validateTaskInput(text) {
  const trimmedText = text.trim();
  if (trimmedText === "") {
    return false;
  }
  return true;
}

// This is the Function with parameter and that will return value to count unfinished tasks
function countRemainingTasks(taskArray) {
  let count = 0;
  // This will Loop through the array of list items
  for (let i = 0; i < taskArray.length; i++) {
    if (!taskArray[i].completed) {
      count++;
    }
  }
  return count;
}

// This is theFunction that will update the DOM using created elements, textContent, and classList
function renderTasks() {
  // Clear current list before re-rendering
  taskList.innerHTML = "";

  // Loop through all tasks to create list items
  for (let i = 0; i < tasks.length; i++) {
    const currentTask = tasks[i];

    const li = document.createElement("li");
    li.classList.add("task-item");
    if (currentTask.completed) {
      li.classList.add("completed");
    }

    const span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = currentTask.text;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("task-actions");

    // This will create the Do / Undo button
    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.classList.add("done-btn");
    doneBtn.textContent = currentTask.completed ? "Undo" : "Done";

    // This is the Click event to toggle completion status
    doneBtn.addEventListener("click", function () {
      tasks[i].completed = !tasks[i].completed;
      renderTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";

    // This is the Click event to remove task from array
    deleteBtn.addEventListener("click", function () {
      tasks.splice(i, 1);
      renderTasks();
    });

    actionsDiv.appendChild(doneBtn);
    actionsDiv.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);
  }

  // Update the counter text
  const remaining = countRemainingTasks(tasks);
  tasksLeftText.textContent = "Remaining To-do item(s) Today: " + remaining;
}

// This is the submit event with preventDefault() and input validation
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const rawValue = taskInput.value;

  // This is the if / else decision for input checking
  if (!validateTaskInput(rawValue)) {
    errorMessage.textContent = "Please enter a task before adding.";
  } else {
    errorMessage.textContent = "";
    tasks.push({
      text: rawValue.trim(),
      completed: false
    });
    taskInput.value = "";
    renderTasks();
  }
});
