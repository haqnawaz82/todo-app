const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskContainer = document.getElementById("taskContainer");

document.addEventListener("DOMContentLoaded", loadTasks);
addTaskBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  li.appendChild(delBtn);

  li.addEventListener("click", () => {
    li.classList.toggle("done");
    updateStorage();
  });

  delBtn.addEventListener("click", e => {
    e.stopPropagation();
    li.remove();
    updateStorage();
  });

  taskContainer.appendChild(li);
  saveTask();
  taskInput.value = "";
}

function saveTask() {
  const tasks = [];
  document.querySelectorAll("#taskContainer li").forEach(li => {
    tasks.push({
      text: li.childNodes[0].textContent,
      done: li.classList.contains("done")
    });
  });
  localStorage.setItem("smartTasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("smartTasks")) || [];
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.classList.add("done");

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    li.appendChild(delBtn);

    li.addEventListener("click", () => {
      li.classList.toggle("done");
      saveTask();
    });

    delBtn.addEventListener("click", e => {
      e.stopPropagation();
      li.remove();
      saveTask();
    });

    taskContainer.appendChild(li);
  });
}

function updateStorage() {
  saveTask();
}
