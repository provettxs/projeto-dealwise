const modal = document.getElementById('modal');
const btnCadastrar = document.getElementById('btnCadastrar');
const salvarProduto = document.getElementById('salvarProduto');
const cancelarProduto = document.getElementById('cancelarProduto');
const produtosContainer = document.getElementById('produtos');

let produtos = JSON.parse(localStorage.getItem('produtos')) || [];

// Função para exibir os produtos salvos
function exibirProdutos() {
  produtosContainer.innerHTML = '';

  produtos.forEach((produto, index) => {
    const div = document.createElement('div');
    div.className = 'produto';

    div.innerHTML = `
      <button class="btnExcluir" data-index="${index}">×</button>
      <img src="${produto.imagem}" alt="${produto.nome}" class="produto-img">
      <h3 class="produto-nome">${produto.nome}</h3>
      <p class="produto-preco">R$ ${produto.preco.toFixed(2)}</p>
      <p class="produto-descricao">${produto.descricao}</p>
    `;

    produtosContainer.appendChild(div);
  });

  document.querySelectorAll('.btnExcluir').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.dataset.index;
      produtos.splice(index, 1);
      localStorage.setItem('produtos', JSON.stringify(produtos));
      exibirProdutos();
    });
  });
}

// Abre o modal
btnCadastrar.addEventListener('click', () => {
  modal.style.display = 'flex';
});

// Cancela e fecha o modal
cancelarProduto.addEventListener('click', () => {
  modal.style.display = 'none';
  limparCampos();
});

salvarProduto.addEventListener('click', () => {
  const nome = document.getElementById('nomeProduto').value.trim();
  const preco = parseFloat(document.getElementById('precoProduto').value.trim());
  const descricao = document.getElementById('descricaoProduto').value.trim();
  const imagemInput = document.getElementById('imagemProduto');

  if (!nome || isNaN(preco) || imagemInput.files.length === 0) {
    alert('Preencha todos os campos corretamente!');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const imagem = e.target.result;

    const novoProduto = {
      nome,
      preco,
      descricao,
      imagem
    };

    produtos.push(novoProduto);
    localStorage.setItem('produtos', JSON.stringify(produtos));
    exibirProdutos();
    modal.style.display = 'none';
    limparCampos();
  };

  reader.readAsDataURL(imagemInput.files[0]);
});


// Limpar campos do modal
function limparCampos() {
  document.getElementById('imagemProduto').value = '';
  document.getElementById('nomeProduto').value = '';
  document.getElementById('precoProduto').value = '';
  document.getElementById('descricaoProduto').value = '';
}
window.onload = function () {
  const empresa = localStorage.getItem('empresaLogada');
  if (empresa) {
    document.getElementById('empresa').innerHTML = `<h1>Olá, ${empresa}!</h1>`;
  } else {
    // Redireciona para login se não estiver logado
     document.getElementById('login-menu').style.display = 'flex';
  }
};
// Inicializar
exibirProdutos();

document.getElementById('btnVoltarProdutos').addEventListener('click', () => {
  window.location.href = '../home/index.html';
});
