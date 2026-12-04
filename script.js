const produtos = [
  {
    nome: "Bola de Basquete",
    preco: 180,
    imagem: "imagens/bola.jpg"
  },
  {
    nome: "Tênis de Basquete",
    preco: 550,
    imagem: "imagens/tenis.jpg"
  },
  {
    nome: "Camisa Regata",
    preco: 130,
    imagem: "imagens/camisa.jpg"
  },
  {
    nome: "Cesta de Basquete",
    preco: 320,
    imagem: "imagens/cesta.jpg"
  }
];

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert("Produto: " + produto.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById("lista-produtos");

  produtos.forEach(function(produto) {
    lista.appendChild(criarCard(produto));
  });
}

mostrarProdutos();