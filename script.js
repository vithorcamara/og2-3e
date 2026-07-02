import { Home } from './pages/Home.js';
import { Sobre } from './pages/Sobre.js';
import { Tasks } from './pages/Tasks.js'; 

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// 🔥 Função principal de navegação
window.navigate = function(page) {
  let content = '';

  if (page === 'home') content = Home();
  if (page === 'about') content = Sobre();
  if (page === 'tasks') content = Tasks(tasks, formatDate);

  document.getElementById('app').innerHTML = content;
};

// 👇 Tornar globais (porque você usa onclick no HTML)
window.addTask = function() {
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const date = document.getElementById('date').value;

  if (!title) {
    alert('O título é obrigatório!');
    return;
  }

  tasks.push({ title, description, date });

  saveTasks();
  navigate('tasks');
};

window.removeTask = function(index) {
  tasks.splice(index, 1);
  saveTasks();
  navigate('tasks');
};

function formatDate(date) {
  if (!date) return '';
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

// Inicialização
navigate('home');