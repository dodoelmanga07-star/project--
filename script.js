

let tasks = [];
let taskToDelete = null;


taskInput.addEventListener('input', function() {
    if (taskInput.value.trim() !== '') {
        addBtn.disabled = false;
    } else {
        addBtn.disabled = true;
    }
});


addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    
    if (taskText !== '') {
        
        const originalText = addBtn.textContent;
        addBtn.textContent = 'تم الإضافة ✓';
        addBtn.classList.add('success');
        addBtn.disabled = true;
        
       
        tasks.push({
            id: Date.now(),
            text: taskText
        });
        
        renderTasks();
        taskInput.value = '';
        
       
        setTimeout(function() {
            addBtn.textContent = originalText;
            addBtn.classList.remove('success');
        }, 2000);
    }
});


taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !addBtn.disabled) {
        addBtn.click();
    }
});


function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        
        tasks.forEach(function(task) {
            const li = document.createElement('li');
            li.className = 'task-item';
            
            const span = document.createElement('span');
            span.className = 'task-text';
            span.textContent = task.text;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'حذف';
            deleteBtn.onclick = function() {
                showDeleteModal(task.id);
            };
            
            li.appendChild(span);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }
}


function showDeleteModal(taskId) {
    taskToDelete = taskId;
    deleteModal.classList.add('show');
}


function hideDeleteModal() {
    deleteModal.classList.remove('show');
    taskToDelete = null;
}


confirmDelete.addEventListener('click', function() {
    if (taskToDelete !== null) {
        tasks = tasks.filter(function(task) {
            return task.id !== taskToDelete;
        });
        renderTasks();
        hideDeleteModal();
    }
});


cancelDelete.addEventListener('click', hideDeleteModal);

deleteModal.addEventListener('click', function(e) {
    if (e.target === deleteModal) {
        hideDeleteModal();
    }
});

renderTasks();
