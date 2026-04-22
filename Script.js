document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    const todosContainer = document.querySelector('.todos-container');
    const progressBar = document.getElementById('progress');
    const progressNumbers = document.getElementById('numbers');
    const form = document.querySelector('.input-area');

    // =========================
    // UI STATE HANDLING
    // =========================
    const toggleEmptyState = () => {
        emptyImage.style.display =
            taskList.children.length === 0 ? 'block' : 'none';

        todosContainer.style.width =
            taskList.children.length > 0 ? '100%' : '50%';
    };

    const updateProgress = () => {
        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll('.checkbox:checked').length;

        progressNumbers.textContent = `${completedTasks}/${totalTasks}`;

        const progressPercent =
            totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

        progressBar.style.width = `${progressPercent}%`;
    };

    // =========================
    // LOCAL STORAGE
    // =========================
    const saveTaskToLocalStorage = () => {
        const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('.checkbox').checked
        }));

        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const loadTasksFromLocalStorage = () => {
        const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

        savedTasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });

        toggleEmptyState();
        updateProgress();
    };

    // =========================
    // CREATE TASK ELEMENT
    // =========================
    const createTaskElement = (taskText, isCompleted = false) => {
        const li = document.createElement('li');

        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${isCompleted ? 'checked' : ''}>
            <span>${taskText}</span>
            <div class="task-buttons">
                <button class="edit-btn"><i class="fas fa-edit"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `;

        const checkbox = li.querySelector('.checkbox');
        const editBtn = li.querySelector('.edit-btn');

        // Initial completed state
        if (isCompleted) {
            li.classList.add('completed');
            editBtn.disabled = true;
            editBtn.style.opacity = 0.5;
        }

        // Checkbox change
        checkbox.addEventListener('change', () => {
            const isChecked = checkbox.checked;

            li.classList.toggle('completed', isChecked);
            editBtn.disabled = isChecked;
            editBtn.style.opacity = isChecked ? 0.5 : 1;

            updateProgress();
            saveTaskToLocalStorage();
        });

        // Edit task
        editBtn.addEventListener('click', () => {
            if (!checkbox.checked) {
                taskInput.value = li.querySelector('span').textContent;
                li.remove();

                toggleEmptyState();
                updateProgress();
                saveTaskToLocalStorage();
            }
        });

        // Delete task
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();

            toggleEmptyState();
            updateProgress();
            saveTaskToLocalStorage();
        });

        taskList.appendChild(li);
    };

    // =========================
    // ADD TASK
    // =========================
    const addTask = (event) => {
        event.preventDefault();

        const taskText = taskInput.value.trim();

        if (!taskText) return;

        // 🚫 Limit to 5 tasks
        if (taskList.children.length >= 5) {
            alert("You can only add up to 5 tasks.");
            return;
        }

        createTaskElement(taskText);

        taskInput.value = '';

        toggleEmptyState();
        updateProgress();
        saveTaskToLocalStorage();
    };

   
    form.addEventListener('submit', addTask);

   
    loadTasksFromLocalStorage();
});