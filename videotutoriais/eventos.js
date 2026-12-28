// 1. Evento 'click' (Contador de cliques)
const btnClicar = document.querySelector('#btn-clicar');
let contador = 0;

btnClicar.addEventListener('click', () => {
  contador++;
  btnClicar.textContent = `Clica aqui (${contador})`;
});

// 2. Evento 'input' (Reage a cada letra escrita)
const campoTexto = document.querySelector('#campo-texto');
const espelho = document.querySelector('#espelho');

campoTexto.addEventListener('input', (event) => {
  espelho.textContent = event.target.value;
});

// 3. Evento 'submit' (Com preventDefault para não recarregar a página)
const formulario = document.querySelector('#meu-formulario');
const inputNome = document.querySelector('#nome-utilizador');
const mensagemForm = document.querySelector('#mensagem-form');

formulario.addEventListener('submit', (event) => {
  event.preventDefault(); // Impede o refresh automático do browser
  mensagemForm.textContent = `Olá, ${inputNome.value}! Formulário submetido com sucesso.`;
  inputNome.value = '';
});
