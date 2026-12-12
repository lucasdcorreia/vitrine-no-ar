const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');

function mostrarProdutos(produtos) {
  aviso.textContent = '';
  produtos.forEach(function (produto) {
    lista.innerHTML += '<div class="cartao">' +
      '<img src="' + produtos.image + '" alt="">' +
      '<h3>' + produtos.title + '</h3>' +
      '<p>R$ ' + produtos.price + '</p>' +
      '</div>';
  });
}

function buscarProdutos() {
  fetch('https://vitrine-no-ar-zeta.vercel.app/api/produtos')
    .then(function (resposta) {
      return resposta.json();
    })
    .then(mostrarProdutos);
}

buscarProdutos();