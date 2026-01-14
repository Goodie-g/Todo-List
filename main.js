const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-task');
const todoList = document.getElementById('todo-list');

let todos = [];


function addTodo() {
    todoList.innerHTML = '';

    function createTodo(text) {
        return {
            id: Date.now(),
            text,
            completed: false
        }
    }

    todos = [...todos, createTodo(todoInput.value)];
    console.log(todos);

    todos.forEach((todo) => {
        todoList.innerHTML += `<p>${todo.text}</p>`
    })
    // for (const todo of todos){
    //     todoList.innerHTML = `<p>${todo.text}</p>`
    // };

    todoInput.value = '';
}

addTodoBtn.addEventListener(('click'), () => {
    addTodo();
});