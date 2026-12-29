
const todoForm = document.querySelector("form");
const todoInput = document.getElementById("todo-input");
const todoListUL = document.getElementById("todo-list");

let currentFilter = "all";
let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function(e)  {
    e.preventDefault();
   
    addTodo();
});

todoInput.addEventListener("focus", () => {
  todoInput.placeholder = "Currently typing...";
});

todoInput.addEventListener("blur", () => {
  todoInput.placeholder = "Create a new todo...";
});

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        updateTodoList();
    });
});

function addTodo() {
    const todoText = todoInput.value.trim();
    if(todoText.length > 0) {

        const todoObject = {
            text: todoText,
            completed: false
        }
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = "";
    };
};

function updateTodoList() {
    todoListUL.innerHTML = "";

    let filteredTodos = allTodos;

    if (currentFilter === "active") {
        filteredTodos = allTodos.filter(todo => !todo.completed);
    } 
    else if (currentFilter === "completed") {
        filteredTodos = allTodos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {
        const todoIndex = allTodos.indexOf(todo);
        const todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    });

    updateTodoCount();
};

function createTodoItem(todo, todoIndex) {
    const todoId = "todo-" + todoIndex;
    const todoLI = document.createElement("li");

    todoLI.className = "todo";

    todoLI.innerHTML = `
        <input type="checkbox" id="${todoId}">

        <label for="${todoId}" class="custom-checkbox">
            <img src="./images/icon-check.svg" alt="">
        </label>

        <label for="${todoId}" class="todo-text"></label>

        <button class="delete-btn">
            <img src="./images/icon-cross.svg" alt="">
        </button>
    `;

    todoLI.querySelector(".todo-text").textContent = todo.text;

    const deleteButton = todoLI.querySelector(".delete-btn");

    deleteButton.addEventListener("click", () => {
        deleteTodoItems(todoIndex);
    });

    const checkbox = todoLI.querySelector("input");

    checkbox.addEventListener("change", () => {
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
        updateTodoCount();
    });

    checkbox.checked = todo.completed;

    return todoLI;
};

function deleteTodoItems(todoIndex) {
    allTodos = allTodos.filter((_, i)=> i !== todoIndex);
    saveTodos();
    updateTodoList();
}

function updateTodoCount() {
    const uncheckedCount = allTodos.filter(todo => !todo.completed).length;

    const itemsLeft = document.getElementById("item-left");
    itemsLeft.textContent = `${uncheckedCount} items left`;
}

function saveTodos() {
    const todosJson = JSON.stringify(allTodos);
    localStorage.setItem ("todos", todosJson);
};

function getTodos() {
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}
