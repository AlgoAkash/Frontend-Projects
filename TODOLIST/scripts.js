document.getElementById('add-btn').addEventListener('click', function () {
    let todoInput = document.getElementById('todo-input');
    let todoText = todoInput.value.trim();

    if (todoText !== "") {
        addTodoItem(todoText);
        todoInput.value = ""; // Clear the input field
    }
});

function addTodoItem(task) {
    let todoList = document.getElementById('todo-list');

    let listItem = document.createElement('li');
    listItem.className = 'todo-item';

    let taskText = document.createElement('span');
    taskText.textContent = task;

    let deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', function () {
        todoList.removeChild(listItem);
    });

    listItem.appendChild(taskText);
    listItem.appendChild(deleteBtn);
    todoList.appendChild(listItem);
}
