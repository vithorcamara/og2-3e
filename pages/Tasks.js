export function Tasks(tasks, formatDate) {
    const items = tasks.map((task, index) => `
      <li>
        <div>
          <strong>${task.title}</strong><br>
          ${task.description ? `<small>${task.description}</small><br>` : ''}
          ${task.date ? `<small>📅 ${formatDate(task.date)}</small>` : ''}
        </div>
        <button class="delete" onclick="removeTask(${index})">X</button>
      </li>
    `).join('');
  
    return `
      <h1>Minhas Tasks</h1>
  
      <input type="text" id="title" placeholder="Título (obrigatório)" />
      <input type="text" id="description" placeholder="Descrição (opcional)" />
      <input type="date" id="date" />
  
      <button onclick="addTask()">Adicionar</button>
  
      <ul>${items}</ul>
    `;
  }