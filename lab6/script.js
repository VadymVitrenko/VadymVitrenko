// A. declaração de variáveis
const nodeInputNumero = document.querySelector('input[type="number"]');
const nodeInputSubmit = document.querySelector('input[type="submit"]');
const nodeUlColecao = document.querySelector('#colecao ul');
const nodeUlRepetidos = document.querySelector('#repetidos ul');
const form = document.querySelector('form');

const nodeTotal = document.querySelector('#colecao span');
const nodeTotalRepetidos = document.querySelector('#repetidos span');

// Carrega as listas do localStorage se existirem, ou inicia como listas vazias []
const colecao = JSON.parse(localStorage.getItem('colecao')) || [];
const repetidos = JSON.parse(localStorage.getItem('repetidos')) || [];


// B. event handlers
function guardaCarta() {
  const valor = Number(nodeInputNumero.value);

  if (colecao.includes(valor)) {
    repetidos.push(valor);
    repetidos.sort((a, b) => a - b);
    atualizaLista(repetidos, nodeUlRepetidos);
  } else {
    colecao.push(valor);
    colecao.sort((a, b) => a - b);
    atualizaLista(colecao, nodeUlColecao);
  }

  guardaNoLocalStorage();
  atualizaContadores();
  nodeInputNumero.value = '';
}

function atualizaLista(lista, nodeUl) {
  nodeUl.innerHTML = '';

  lista.forEach((cromo, index) => {
    if (nodeUl === nodeUlRepetidos) {
      nodeUl.innerHTML += `<li>${cromo} <button data-index="${index}">Eliminar</button></li>`;
    } else {
      nodeUl.innerHTML += `<li>${cromo}</li>`;
    }
  });

  if (nodeUl === nodeUlRepetidos) {
    configuraBotoesEliminar();
  }
}

function atualizaContadores() {
  if (nodeTotal) nodeTotal.textContent = colecao.length;
  if (nodeTotalRepetidos) nodeTotalRepetidos.textContent = repetidos.length;
}

// Guarda ambas as listas no localStorage convertidas para texto JSON
function guardaNoLocalStorage() {
  localStorage.setItem('colecao', JSON.stringify(colecao));
  localStorage.setItem('repetidos', JSON.stringify(repetidos));
}


// C. event listeners
form.onsubmit = (event) => {
  event.preventDefault();
  guardaCarta();
};

function configuraBotoesEliminar() {
  const botoesEliminar = document.querySelectorAll('#repetidos button');

  botoesEliminar.forEach((botao) => {
    botao.onclick = () => {
      const index = Number(botao.dataset.index);
      
      repetidos.splice(index, 1);
      
      guardaNoLocalStorage(); // Atualiza o localStorage após eliminar
      atualizaLista(repetidos, nodeUlRepetidos);
      atualizaContadores();
    };
  });
}


// D. inicialização ao carregar/refrescar a página
atualizaLista(colecao, nodeUlColecao);
atualizaLista(repetidos, nodeUlRepetidos);
atualizaContadores();
