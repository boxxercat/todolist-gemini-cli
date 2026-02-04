document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDescriptionInput = document.getElementById('todo-description');
    const todoList = document.getElementById('todo-list');

    // 시작할 때 로컬 스토리지에서 Todo 불러오기
    loadTodos();

    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = todoTitleInput.value.trim();
        const description = todoDescriptionInput.value.trim();

        if (title === '') {
            alert('제목을 입력해주세요!');
            return;
        }

        const todo = {
            id: Date.now(), // 고유 ID
            title,
            description
        };

        addTodoToList(todo);
        saveTodoToLocalStorage(todo);

        todoTitleInput.value = '';
        todoDescriptionInput.value = '';
    });

    function addTodoToList(todo) {
        const li = document.createElement('li');
        li.setAttribute('data-id', todo.id);
        li.classList.add('todo-item');

        const topRow = document.createElement('div');
        topRow.className = 'todo-top-row';

        const titleSpan = document.createElement('span');
        titleSpan.textContent = todo.title;
        titleSpan.className = 'todo-title';

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '삭제';
        deleteBtn.className = 'delete-btn';

        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // 아코디언 토글 방지
            removeTodo(todo.id);
        });

        const descriptionDiv = document.createElement('div');
        descriptionDiv.className = 'todo-description-content';
        descriptionDiv.textContent = todo.description || '상세내용 없음';

        topRow.appendChild(titleSpan);
        topRow.appendChild(deleteBtn);

        li.appendChild(topRow);
        li.appendChild(descriptionDiv);

        // 아코디언 기능
        li.addEventListener('click', () => {
            li.classList.toggle('active');
        });
        
        todoList.appendChild(li);
    }
    
    function removeTodo(id) {
        // DOM에서 삭제
        const liToRemove = document.querySelector(`li[data-id='${id}']`);
        if (liToRemove) {
            liToRemove.remove();
        }
        // 로컬 스토리지에서 삭제
        removeTodoFromLocalStorage(id);
    }

    function getTodosFromLocalStorage() {
        return JSON.parse(localStorage.getItem('todos')) || [];
    }

    function saveTodoToLocalStorage(todo) {
        const todos = getTodosFromLocalStorage();
        todos.push(todo);
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function removeTodoFromLocalStorage(id) {
        let todos = getTodosFromLocalStorage();
        todos = todos.filter(todo => todo.id !== id);
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        const todos = getTodosFromLocalStorage();
        todos.forEach(todo => addTodoToList(todo));
    }
});
