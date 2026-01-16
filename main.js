const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-task');
const todoList = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

// -- actions


function createTodo(text) {
        return {
            id: Date.now(),
            text,
            completed: false
        }
    }

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

function renderTodos() {
    todoList.innerHTML = '';

    for (const todo of todos){
        todoList.innerHTML += `
        <div class="todo">
        <p>${todo.text}</p>
        <button id="delete-btn" class="delete-btn" data-id="${todo.id}">delete</button>
        </div>
        `;
    };
}

function addTodo() {
    if (!todoInput.value.trim()) return;

    todos = [...todos, createTodo(todoInput.value)];
    saveTodos();
    renderTodos();

    todoInput.value = '';
}


function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();

}

// -- routing

function handleTodoClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;

    const id = Number(btn.dataset.id);

    if (btn.classList.contains('delete-btn')) {
        deleteTodo(id);
    }
}

// -- events

addTodoBtn.addEventListener(('click'), addTodo);

todoList.addEventListener('click', handleTodoClick)

// -- initial render

renderTodos();