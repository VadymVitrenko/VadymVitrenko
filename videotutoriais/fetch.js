const btnCarregar = document.querySelector('#btn-carregar');
const listaPosts = document.querySelector('#lista-posts');
const formPost = document.querySelector('#form-post');
const respostaPost = document.querySelector('#resposta-post');

// 1, 2 e 3: Fetch GET
async function carregarPosts() {
  const resposta = await fetch('https://typicode.com');

  const posts = await resposta.json();

  listaPosts.innerHTML = '';
  posts.forEach((post) => {
    const li = document.createElement('li');
    li.textContent = post.title;
    listaPosts.appendChild(li);
  });
}

btnCarregar.addEventListener('click', carregarPosts);

// 4: Fetch POST
formPost.addEventListener('submit', async (event) => {
  event.preventDefault();

  const titulo = document.querySelector('#titulo-post').value;
  const corpo = document.querySelector('#corpo-post').value;

  const resposta = await fetch('https://typicode.com', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: titulo,
      body: corpo,
      userId: 1
    })
  });

  const dadosCriados = await resposta.json();
  respostaPost.textContent = `Enviado com sucesso! ID: ${dadosCriados.id} - Título: ${dadosCriados.title}`;
  formPost.reset();
});
