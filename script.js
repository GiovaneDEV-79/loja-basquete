const servicos = [
  { nome: "Treino Individual", preco: 80, imagem: "imagens/treino.jpg" },
  { nome: "Aula em Grupo", preco: 50, imagem: "imagens/grupo.jpg" },
  { nome: "Preparação Física", preco: 100, imagem: "imagens/fisico.jpg" },
  { nome: "Análise de Jogo", preco: 70, imagem: "imagens/analise.jpg" }
];

// Cria um card reutilizável para cada serviço
function criarCard(servico) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = servico.imagem;
  imagem.alt = servico.nome;

  const nome = document.createElement("h3");
  nome.textContent = servico.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = servico.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";
  botao.addEventListener("click", function() {
    alert("Serviço: " + servico.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card na página
function mostrarServicos() {
  const lista = document.getElementById("lista-produtos");

  servicos.forEach(function(servico) {
    lista.appendChild(criarCard(servico));
  });
}

mostrarServicos();