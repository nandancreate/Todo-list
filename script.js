const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

const todos = JSON.parse(localStorage.getItem("todos")) || [];

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = input.value.trim();

  if (text == "") return;

  todos.push({
    text: text,
    completed: false,
  });

  input.value = "";
  saveTodos();
  renderTodos();
}

input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});

function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    if (todo.completed) {
      li.classList.add("completed");
    }

    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    checkbox.addEventListener("change", () => {
      todos[index].completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    // task text
    const span = document.createElement("span");
    span.textContent = todo.text;

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";

    deleteBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
  });
}
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
renderTodos();
