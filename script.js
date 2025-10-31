let todos = [];
let currentInput = "";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function updateDisplay() {
  taskList.innerHTML = "";

  if(todos.length === 0) {
    taskList.innerHTML = "<li>No tasks yet</li>";
    return;
  }

  todos.forEach((todo, index) =>  {
    const li = document.createElement("li");
     li.textContent = todo.text;

     if(todo.done) {
      li.style.textDecoration = "line-through";
      li.style.color = "gray";
     }

     li.addEventListener("click", () => {
      todos[index].done = !todos[index].done;
      updateDisplay();
     });

    const delBtn = document.createElement("button");
    delBtn.textContent = "×";
    delBtn.classList.add("delete-btn");

     delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      todos.splice(index, 1);
      updateDisplay();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function addTask (){
  if(!currentInput.trim()) return;

todos.push({ text: currentInput.trim(), done: false });
currentInput = "";
taskInput.value = "";
updateDisplay();

}

function resetAll() {
  todos = [];
  currentInput = "";
  taskInput.value = "";
  updateDisplay();
}

taskInput.addEventListener("input", (e) => {
  currentInput = e.target.value;
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

updateDisplay();








