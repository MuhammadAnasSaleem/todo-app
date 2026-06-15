const form = document.querySelector(".form");
console.log(form);
const btn = document.querySelector(".btn");
const task = document.querySelector(".task");
const deleteAll = document.querySelector(".deleteall");
console.log(deleteAll);

// or via CommonJS
// const Swal = require("sweetalert2");
const addTask = (event) => {
  event.preventDefault();
  const currentForm = event.target;
  let userInput = currentForm.elements[0].value;
  if (userInput.trim() === "") {
    Swal.fire({
      title: "Error!",
      text: "Todo can't be empty",
      icon: "error",
    });
  } else {
    console.log("todo updated");
    addTicket(userInput);
    currentForm.reset();
    saveData();
  }
};
form.addEventListener("submit", addTask);

const addTicket = (value) => {
  const newBox = document.createElement("div");
  const newDiv = document.createElement("div");
  const newSpan = document.createElement("span");
  const newIcon = document.createElement("i");
  newDiv.textContent = value;
  newBox.classList.add("taskbox");
  newSpan.classList.add("delete");
  newIcon.classList.add("fa-solid", "fa-trash", "trash");
  newDiv.classList.add("tasktext");
  newSpan.appendChild(newIcon);
  newBox.appendChild(newDiv);
  newBox.appendChild(newSpan);
  task.appendChild(newBox);
  console.log(newBox);
};
const checkTask = (event) => {
  if (event.target.classList.contains("tasktext")) {
    event.target.classList.toggle("checked");
  }
  const deleteBtn = event.target.closest(".delete");
  if (deleteBtn) {
    deleteBtn.parentElement.remove();
  }

  saveData();
};
const saveData = () => {
  localStorage.setItem("data", task.innerHTML);
};
const showData = () => {
  task.innerHTML = localStorage.getItem("data");
};
task.addEventListener("click", checkTask);
deleteAll.addEventListener("click", () => {
  task.innerHTML = "";
  saveData();
});
showData();
