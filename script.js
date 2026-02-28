document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('todo-input');
  const ulist = document.getElementById('todo-list');
  const button = document.getElementById('add-task-btn')


  let tasks = JSON.parse(localStorage.getItem('task')) || [];
  tasks.forEach(task => {
    renderTask(task);
  });
  button.addEventListener('click', function () {
    const inputText = input.value.trim();
    if (inputText === "") return;

    const newTask = {
      id: Date.now(),
      text: inputText,
      completed: false
    }
    tasks.push(newTask);
    saveTask();
    renderTask(newTask);
    input.value = "";
    console.log(tasks);
    renderTask();
  })

  function renderTask(task) {
    const li = document.createElement('li');
    li.setAttribute('data-id', task.id);/// "data-id" = 1234221 etc
    li.innerHTML = `<span>${task.text}</span>
    <button>delete</button>`;
    ulist.appendChild(li);

    li.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      task.completed = !task.completed;
      li.classList.toggle('completed');
      saveTask();
    })

    li.querySelector('button').addEventListener('click', (event) => {
      event.stopPropagation();//prevent bubbling
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTask();
    })
  }


  function saveTask() {
    localStorage.setItem("task", JSON.stringify(tasks));
  }
})

/* document.getElementById('add-task-btn').addEventListener('click', function () {
    let input = document.getElementById('todo-input').value;
    let li = document.createElement('li');
    li.textContent = input;
    document.getElementById('todo-list').appendChild(li);
    let button = document.createElement('button');
    button.textContent = "delete";
    li.appendChild(button);
    
  }) */