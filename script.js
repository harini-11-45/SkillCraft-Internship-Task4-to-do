const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const dateValue = taskDate.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const taskContent = document.createElement("div");
  taskContent.innerHTML = `<strong>${taskText}</strong><br><small>${dateValue}</small>`;
  taskContent.addEventListener("click", function () {
    taskContent.classList.toggle("completed");
  });

  const buttonDiv = document.createElement("div");
  buttonDiv.classList.add("task-buttons");

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.onclick = function () {
    const newTask = prompt("Edit task:", taskText);
    if (newTask !== null && newTask.trim() !== "") {
      taskContent.innerHTML = `<strong>${newTask}</strong><br><small>${dateValue}</small>`;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function () {
    li.remove();
  };

  buttonDiv.appendChild(editBtn);
  buttonDiv.appendChild(deleteBtn);

  li.appendChild(taskContent);
  li.appendChild(buttonDiv);

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
}
