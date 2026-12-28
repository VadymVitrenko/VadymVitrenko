// 1. Selecionar elementos do DOM
const titulo = document.querySelector('#titulo');
const paragrafos = document.querySelectorAll('.descricao');
const lista = document.getElementById('lista-tarefas');

// 2. Alterar texto e HTML
titulo.textContent = 'Título Alterado com JavaScript';

// Percorrer vários elementos selecionados com querySelectorAll
paragrafos.forEach((p, index) => {
  p.textContent = `Parágrafo ${index + 1} modificado`;
});

// 3. Alterar estilos e classes CSS
titulo.style.color = 'darkblue';
paragrafos.classList.add('destaque'); // Adiciona a classe CSS

// 4. Criar e adicionar novos elementos (createElement + appendChild)
const novoItem = document.createElement('li');
novoItem.textContent = 'Dominar JavaScript (DOM)';
lista.appendChild(novoItem);

// 5. Inserir HTML diretamente com innerHTML
lista.innerHTML += '<li>Preparar a defesa</li>';
