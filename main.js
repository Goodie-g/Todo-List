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
        <input type="checkbox" class="toggle-btn" data-id="${todo.id}" ${todo.completed ? 'checked' : ''}>
        <div class="todo">
        <p style="text-decoration:${!todo.completed ? 'none' : 'line-through'}">${todo.text}</p>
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
    localStorage.removeItem(id);
    saveTodos();
    renderTodos();
    console.log(localStorage.getItem('todos'))
}

function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo

    );
    saveTodos();
    renderTodos();

}

// -- routing

function handleTodoClick(e) {
    const target = e.target;
    const checkbox = target.closest('input[type="checkbox"]');

    if (checkbox) {
        const id = Number(checkbox.dataset.id);
        toggleTodo(id);
        return;
    }

    const deleteBtn = target.closest('.delete-btn');
    if (deleteBtn) {
        const id = Number(deleteBtn.dataset.id);
        deleteTodo(id);
        return;
    }
}

// -- events

addTodoBtn.addEventListener(('click'), addTodo);

todoList.addEventListener('click', handleTodoClick)

// -- initial render

renderTodos();