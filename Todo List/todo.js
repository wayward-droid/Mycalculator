// This is where we keep all tasks
let tasks = [];

// Load saved tasks when the page opens
loadTasks();

function addTask() {
  // Get the words typed into the box
  let task = document.getElementById("task").value;

  // Do not add an empty task
  if (task === "") {
    return;
  }

  // Add the new task to our tasks list
  tasks.push({
    name: task,
    completed: false
  });

  // Save and show the tasks
  saveTasks();
  showTasks();

  // Empty the input box
  document.getElementById("task").value = "";
}

function showTasks() {
  // Get the list on the page
  let list = document.getElementById("list");

  // Clear the old list before showing it again
  list.innerHTML = "";

  // Go through every task
  for (let i = 0; i < tasks.length; i++) {
    let item = document.createElement("li");

    // Make a checkbox
    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = tasks[i].completed;

    // Make the task text
    let taskText = document.createElement("span");
    taskText.innerHTML = tasks[i].name;

    // Make the Completed message
    let completedText = document.createElement("span");
    completedText.innerHTML = "Completed";
    completedText.className = "completed";

    // Show completed styles only when the task is checked
    if (tasks[i].completed) {
      taskText.className = "done";
      completedText.style.display = "block";
    } else {
      completedText.style.display = "none";
    }

    // When checkbox is clicked
    checkBox.onclick = function () {
      tasks[i].completed = checkBox.checked;

      saveTasks();
      showTasks();
    };

    // Make a Remove button
    let removeButton = document.createElement("button");
    removeButton.innerHTML = "Remove";
    removeButton.className = "remove-button";

    // Remove the task when the button is clicked
    removeButton.onclick = function () {
      tasks.splice(i, 1);

      saveTasks();
      showTasks();
    };

    // Put everything inside one task row
    item.appendChild(checkBox);
    item.appendChild(taskText);
    item.appendChild(completedText);
    item.appendChild(removeButton);

    // Add the task row to the page
    list.appendChild(item);
  }
}

function saveTasks() {
  // Save tasks in the browser
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
  // Get saved tasks from the browser
  let savedTasks = localStorage.getItem("myTasks");

  // If tasks were saved before, use them
  if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
  }

  // Show the tasks on the page
  showTasks();
}