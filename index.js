const inputTodo = document.getElementById("input-todo");
const addButton = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

function addtask() {
    const text = inputTodo.value.trim();
    if (!text){
        return
    };

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.className = "box2";
    span.textContent = text;
    
    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = 'Delete';
 

    span.addEventListener('click', function() {
        span.classList.toggle('completed')
    });

    del.addEventListener('click', function() {
        todoList.removeChild(li);
    })


    li.appendChild(span);
    li.appendChild(del);
    // li.appendChild(li);
    todoList.appendChild(li);
    inputTodo.value = '';
    inputTodo.focus();

}

addButton.addEventListener('click', addtask);
inputTodo.addEventListener('keypress', function(e){
    if(e.key === 'Enter') {
        addtask();
    }
 })