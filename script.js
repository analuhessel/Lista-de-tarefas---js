const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('task-list');


document.addEventListener('DOMContentLoaded', carregarTarefas);


addBtn.addEventListener('click', adicionarTarefa);
input.addEventListener('keypress', e => {
  if (e.key === 'Enter') adicionarTarefa();
});

function adicionarTarefa() {
  const texto = input.value.trim();
  if (texto === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${texto}</span>
    <button class="delete">✖</button>
  `;

  li.querySelector('span').addEventListener('click', () => {
    li.classList.toggle('completed');
    salvarTarefas();
  });

  li.querySelector('.delete').addEventListener('click', () => {
    li.remove();
    salvarTarefas();
  });

  list.appendChild(li);
  input.value = '';
  salvarTarefas();
}

function salvarTarefas() {
  const tarefas = [];
  document.querySelectorAll('li').forEach(li => {
    tarefas.push({
      texto: li.querySelector('span').textContent,
      completa: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function carregarTarefas() {
  const tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
  tarefas.forEach(tarefa => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${tarefa.texto}</span>
      <button class="delete">✖</button>
    `;
    if (tarefa.completa) li.classList.add('completed');

    li.querySelector('span').addEventListener('click', () => {
      li.classList.toggle('completed');
      salvarTarefas();
    });

    li.querySelector('.delete').addEventListener('click', () => {
      li.remove();
      salvarTarefas();
    });

    list.appendChild(li);
  });
}
