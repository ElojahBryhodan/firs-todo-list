const ptsTask = document.getElementById('ptsTask');
const tBody = document.getElementById('tBody');
const inputTask = document.getElementById('inputTask');
const button = document.getElementById('button');
const completedTask = document.getElementById('completedTask');
const notCopmpleted = document.getElementById('notCompleted');
const AllTask = document.getElementById('All');
const clear = document.getElementById('clear');



let tasks = [];

inputTask.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    button.click();             
  }
});

button.addEventListener('click', () => {
    let valueTask = inputTask.value;
    if(!valueTask) return;
    
    tasks.push(valueTask);

    const newTask = document.createElement('tr');
    const textTask = document.createElement('td');
    textTask.textContent = valueTask;
    newTask.appendChild(textTask);

    tBody.appendChild(newTask);

    

    const checkBoxPlace = document.createElement('td');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = "check"

    checkBoxPlace.appendChild(checkbox);
    newTask.appendChild(checkBoxPlace);

    
    checkbox.addEventListener('change', () => {
        textTask.id = checkbox.checked ? 'completed': '';
    });

    inputTask.value = '';
    ptsTask.textContent = tasks.length;
})

function showCompleted() {
  tBody.querySelectorAll('tr').forEach(row => {
    const cb = row.querySelector('input[type="checkbox"]');
    row.style.display = (cb && cb.checked) ? 'table-row' : 'none';
  });
}

function showNotCompleted() {
  tBody.querySelectorAll('tr').forEach(row => {
    const cb = row.querySelector('input[type="checkbox"]');
    row.style.display = (cb && !cb.checked) ? 'table-row' : 'none';
  });
}

function showAll() {
  tBody.querySelectorAll('tr').forEach(row => {
    row.style.display = 'table-row';
  });
}

function clearCompleted() {
    const rows = tBody.querySelectorAll('tr');

    rows.forEach(row => {
        const cb = row.querySelector('input[type="checkbox"]');
        if (cb && cb.checked) {
            row.remove();
        }
    });

    
    tasks = [];
    tBody.querySelectorAll('tr').forEach(row => {
        const text = row.querySelector('td');
        if (text) tasks.push(text.textContent);
    });

    if (ptsTask) ptsTask.textContent = tasks.length;
}


completedTask.addEventListener('click', showCompleted);
notCopmpleted.addEventListener('click', showNotCompleted);
AllTask.addEventListener('click', showAll);
clear.addEventListener('click', clearCompleted);