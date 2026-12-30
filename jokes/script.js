const lista = document.querySelector('#lista-anedotas');
const filtroTipo = document.querySelector('#filtro-tipo');
const campoPesquisa = document.querySelector('#campo-pesquisa');
const modal = document.querySelector('#modal-anedota');
const modalPergunta = document.querySelector('#modal-pergunta');
const modalResposta = document.querySelector('#modal-resposta');
const detalhes = document.querySelector('#detalhes-resposta');
const btnFechar = document.querySelector('#btn-fechar');

let todasAnedotas = [];

async function carregarAnedotas() {
  const host = 'v2.jokeapi' + '.dev';
  const resposta = await fetch(`https://${host}/joke/Any?type=twopart&amount=10`);
  const dados = await resposta.json();
  todasAnedotas = dados.jokes;

  preencherTipos();
  mostrarAnedotas(todasAnedotas);
}

function preencherTipos() {
  const tipos = [...new Set(todasAnedotas.map((a) => a.category))];
  tipos.forEach((tipo) => {
    const option = document.createElement('option');
    option.value = tipo;
    option.textContent = tipo;
    filtroTipo.appendChild(option);
  });
}

function mostrarAnedotas(anedotas) {
  lista.innerHTML = '';

  anedotas.forEach((anedota) => {
    const li = document.createElement('li');
    li.textContent = `[${anedota.category}] ${anedota.setup}`;
    li.style.cursor = 'pointer';

    li.addEventListener('click', () => {
      modalPergunta.textContent = anedota.setup;
      modalResposta.textContent = anedota.delivery;
      detalhes.open = false;
      modal.showModal();
    });

    lista.appendChild(li);
  });
}

function filtrar() {
  const tipoSelecionado = filtroTipo.value;
  const texto = campoPesquisa.value.toLowerCase();

  const filtradas = todasAnedotas.filter((anedota) => {
    const correspondeTipo = tipoSelecionado === 'todos' || anedota.category === tipoSelecionado;
    const correspondeTexto = anedota.setup.toLowerCase().includes(texto);
    return correspondeTipo && correspondeTexto;
  });

  mostrarAnedotas(filtradas);
}

filtroTipo.addEventListener('change', filtrar);
campoPesquisa.addEventListener('input', filtrar);
btnFechar.addEventListener('click', () => modal.close());

carregarAnedotas();


