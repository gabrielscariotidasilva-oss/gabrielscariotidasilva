const categorias = {
  racoes: "Rações",
  brinquedos: "Brinquedos",
  acessorios: "Acessórios",
  higiene: "Higiene"
};

const produtos = [
  {
    id: 1,
    nome: "Ração para Cães Adultos",
    categoria: "racoes",
    preco: 119.9,
    imagem: "img/racaocachorros.jpg",
    destaque: true,
    descricao: "Ração completa e balanceada para cães adultos de todos os portes, em pacote de 10 kg. Ajuda a manter a energia, a digestão e o pelo saudáveis no dia a dia. Também temos versões em sachê e lata."
  },
  {
    id: 2,
    nome: "Ração para Gatos Adultos",
    categoria: "racoes",
    preco: 109.9,
    imagem: "img/racaogatos.jpg",
    destaque: true,
    descricao: "Alimento completo para gatos adultos, em pacote de 10 kg, com sabor que os gatinhos adoram. Contribui para a saúde do pelo e do trato urinário. Também temos versões em sachê e lata."
  },
  {
    id: 3,
    nome: "Kit de Brinquedos para Cães",
    categoria: "brinquedos",
    preco: 39.9,
    imagem: "img/brincachorros.jpg",
    destaque: false,
    descricao: "Kit com vários brinquedos de borracha e pelúcia em formatos divertidos, que apitam e estimulam o cão a brincar. Ótimo para gastar energia, distrair e fortalecer a mordida."
  },
  {
    id: 4,
    nome: "Kit de Brinquedos para Gatos",
    categoria: "brinquedos",
    preco: 24.9,
    imagem: "img/bringato.jpg",
    destaque: false,
    descricao: "Kit com bolinhas e varinhas de penas coloridas para estimular o instinto de caça do seu gato. Diversão garantida e mais exercício dentro de casa."
  },
  {
    id: 5,
    nome: "Coleiras e Guias",
    categoria: "acessorios",
    preco: 49.9,
    imagem: "img/coleiras.jpg",
    destaque: false,
    descricao: "Coleiras ajustáveis com plaquinha de identificação e guias retráteis em várias cores. Resistentes, confortáveis e seguras para os passeios diários."
  },
  {
    id: 6,
    nome: "Cama e Comedouro",
    categoria: "acessorios",
    preco: 159.9,
    imagem: "img/camaepote.jpg",
    destaque: false,
    descricao: "Conjunto com casinha/cama para o pet descansar e comedouro com reservatório de ração e água. Praticidade para você e conforto para o seu melhor amigo."
  },
  {
    id: 7,
    nome: "Shampoo e Escova",
    categoria: "higiene",
    preco: 34.9,
    imagem: "img/shampoo.jpg",
    destaque: true,
    descricao: "Shampoos para cães e gatos que deixam o pelo limpo, macio e cheiroso, acompanhados de escovas que ajudam a soltar os pelos mortos e massagear a pele."
  },
  {
    id: 8,
    nome: "Banheira para Pets",
    categoria: "higiene",
    preco: 189.9,
    imagem: "img/banheiras.jpg",
    destaque: true,
    descricao: "Banheira prática para dar banho no seu pet em casa, com modelos dobráveis que ocupam pouco espaço e suporte que deixa o banho mais confortável para você."
  }
];

const CHAVE_CARRINHO = "carrinhoBigodinhos";
let temporizadorAviso;

const dentroDePages = /\/pages\/[^\/]*$/.test(window.location.pathname);
const raiz = dentroDePages ? "../" : "";
const pasta = dentroDePages ? "" : "pages/";

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function buscarProduto(id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id == id) {
      return produtos[i];
    }
  }
  return null;
}

function mostrarAviso(texto) {
  let aviso = document.getElementById("aviso");

  if (aviso == null) {
    aviso = document.createElement("div");
    aviso.id = "aviso";
    aviso.className = "aviso";
    aviso.setAttribute("role", "status");
    document.body.appendChild(aviso);
  }

  aviso.textContent = texto;
  aviso.classList.add("visivel");

  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(function () {
    aviso.classList.remove("visivel");
  }, 2000);
}

function pegarCarrinho() {
  const salvo = localStorage.getItem(CHAVE_CARRINHO);
  if (salvo) {
    return JSON.parse(salvo);
  }
  return [];
}

function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  atualizarContador();
}

function atualizarContador() {
  const contador = document.getElementById("contador");
  if (contador == null) {
    return;
  }

  const carrinho = pegarCarrinho();
  let quantidade = 0;
  for (let i = 0; i < carrinho.length; i++) {
    quantidade = quantidade + carrinho[i].quantidade;
  }
  contador.textContent = quantidade;
}


function adicionarAoCarrinho(id, quantidade) {
  const carrinho = pegarCarrinho();
  const LIMITE_CARRINHO = 30;
  let achou = false;

  let quantidadeTotal = carrinho.reduce(
    (total, item) => total + item.quantidade, 0
  );

  if (quantidadeTotal + quantidade > LIMITE_CARRINHO) {
    alert("Você atingiu o limite de 30 produtos no carrinho!");
    return;
  }

  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id == id) {
      carrinho[i].quantidade += quantidade;
      achou = true;
      break;
    }
  }

  if (achou == false) {
    carrinho.push({ id: id, quantidade: quantidade });
  }

  salvarCarrinho(carrinho);
  mostrarAviso("Produto adicionado ao carrinho!");
}


function removerDoCarrinho(id) {
  const carrinho = pegarCarrinho();
  const novoCarrinho = [];

  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id != id) {
      novoCarrinho.push(carrinho[i]);
    }
  }

  salvarCarrinho(novoCarrinho);
  mostrarCarrinho();
}


function alterarQuantidade(id, mudanca) {
  const carrinho = pegarCarrinho();
  const LIMITE_CARRINHO = 30;

  let quantidadeTotal = carrinho.reduce(
    (total, item) => total + item.quantidade, 0
  );

  if (mudanca > 0 && quantidadeTotal + mudanca > LIMITE_CARRINHO) {
    alert("Você atingiu o limite de 30 produtos no carrinho!");
    return;
  }

  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id == id) {
      carrinho[i].quantidade += mudanca;

      if (carrinho[i].quantidade <= 0) {
        removerDoCarrinho(id);
        return;
      }
    }
  }
  salvarCarrinho(carrinho);
  mostrarCarrinho();
}


function limparCarrinho() {
  if (confirm("Deseja esvaziar o carrinho?")) {
    salvarCarrinho([]);
    mostrarCarrinho();
  }
}

function calcularTotal() {
  const carrinho = pegarCarrinho();
  let total = 0;

  for (let i = 0; i < carrinho.length; i++) {
    const produto = buscarProduto(carrinho[i].id);
    if (produto != null) {
      total = total + produto.preco * carrinho[i].quantidade;
    }
  }

  return total;
}

function criarCard(p) {
  return `
    <div class="card-produto">
      <a href="${pasta}produto.html?id=${p.id}">
        <img src="${raiz}${p.imagem}" alt="${p.nome}">
      </a>
      <span class="etiqueta">${categorias[p.categoria]}</span>
      <h3><a href="${pasta}produto.html?id=${p.id}">${p.nome}</a></h3>
      <p class="preco">${formatarPreco(p.preco)}</p>
      <a class="botao botao-pequeno botao-contorno" href="${pasta}produto.html?id=${p.id}">Ver detalhes</a>
      <button class="botao botao-pequeno" onclick="adicionarAoCarrinho(${p.id}, 1)">Adicionar ao carrinho</button>
    </div>
  `;
}

function mostrarCatalogo(categoria) {
  const catalogo = document.getElementById("catalogo");
  if (catalogo == null) {
    return; 
  }

  let html = "";
  for (let i = 0; i < produtos.length; i++) {
    const p = produtos[i];
    if (categoria == "todos" || p.categoria == categoria) {
      html += criarCard(p);
    }
  }
  catalogo.innerHTML = html;

  const botoes = document.querySelectorAll(".filtro");
  for (let i = 0; i < botoes.length; i++) {
    if (botoes[i].dataset.categoria == categoria) {
      botoes[i].classList.add("ativo");
    } else {
      botoes[i].classList.remove("ativo");
    }
  }
}

function mostrarDestaques() {
  const area = document.getElementById("destaques");
  if (area == null) {
    return; 
  }

  let html = "";
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].destaque == true) {
      html += criarCard(produtos[i]);
    }
  }
  area.innerHTML = html;
}

function mostrarProduto() {
  const area = document.getElementById("produto");
  if (area == null) {
    return; 
  }

  const parametros = new URLSearchParams(window.location.search);
  const p = buscarProduto(parametros.get("id"));

  if (p == null) {
    area.innerHTML = `
      <div class="vazio">
        <p>Produto não encontrado.</p>
        <a class="botao" href="${pasta}produtos.html">Ver todos os produtos</a>
      </div>
    `;
    return;
  }

  document.title = p.nome + " - Bigodinhos";

  area.innerHTML = `
    <div class="produto-detalhe">
      <img src="${raiz}${p.imagem}" alt="${p.nome}">
      <div class="produto-info">
        <span class="etiqueta">${categorias[p.categoria]}</span>
        <h2>${p.nome}</h2>
        <p class="descricao">${p.descricao}</p>
        <p class="preco preco-grande">${formatarPreco(p.preco)}</p>
        <div class="campo-quantidade">
          <label for="qtd">Quantidade:</label>
          <input type="number" id="qtd" value="1" min="1" max="99">
        </div>
        <button class="botao" onclick="adicionarDaPaginaDoProduto(${p.id})">Adicionar ao carrinho</button>
        <a class="botao botao-contorno" href="${pasta}carrinho.html">Ir para o carrinho</a>
      </div>
    </div>
  `;
}

function adicionarDaPaginaDoProduto(id) {
  let quantidade = parseInt(document.getElementById("qtd").value);

  if (isNaN(quantidade) || quantidade < 1) {
    quantidade = 1;
  }
  if (quantidade > 99) {
    quantidade = 99;
  }

  adicionarAoCarrinho(id, quantidade);
}

function mostrarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  if (lista == null) {
    return; 
  }

  const carrinho = pegarCarrinho();
  const resumo = document.getElementById("resumo");

  if (carrinho.length == 0) {
    lista.innerHTML = `
      <div class="vazio">
        <p>Seu carrinho está vazio.</p>
        <a class="botao" href="${pasta}produtos.html">Ver produtos</a>
      </div>
    `;
    resumo.classList.add("escondido");
    document.getElementById("checkout").classList.add("escondido");
    return;
  }

  resumo.classList.remove("escondido");

  let html = "";
  for (let i = 0; i < carrinho.length; i++) {
    const item = carrinho[i];
    const p = buscarProduto(item.id);

    if (p != null) {
      const subtotal = p.preco * item.quantidade;

      html += `
        <div class="item-carrinho">
          <a href="${pasta}produto.html?id=${p.id}"><img src="${raiz}${p.imagem}" alt="${p.nome}"></a>
          <div class="item-info">
            <h3>${p.nome}</h3>
            <p>Preço: ${formatarPreco(p.preco)}</p>
            <p>Subtotal: <strong>${formatarPreco(subtotal)}</strong></p>
          </div>
          <div class="item-quantidade">
            <button onclick="alterarQuantidade(${p.id}, -1)" aria-label="Diminuir quantidade">-</button>
            <span>${item.quantidade}</span>
            <button onclick="alterarQuantidade(${p.id}, 1)" aria-label="Aumentar quantidade">+</button>
          </div>
          <button class="botao botao-pequeno botao-perigo" onclick="removerDoCarrinho(${p.id})">Remover</button>
        </div>
      `;
    }
  }

  lista.innerHTML = html;

  const total = formatarPreco(calcularTotal());
  document.getElementById("total").textContent = total;
  document.getElementById("total-form").textContent = total;
}

function mostrarFormulario() {
  const checkout = document.getElementById("checkout");
  checkout.classList.remove("escondido");
  checkout.scrollIntoView();
}

function finalizarCompra(evento) {
  evento.preventDefault(); 

  const nome = document.getElementById("nome").value;
  const endereco = document.getElementById("endereco").value;
  const pagamento = document.getElementById("pagamento").value;
  const carrinho = pegarCarrinho();

  if (carrinho.length == 0) {
    mostrarAviso("Seu carrinho está vazio!");
    return;
  }

  const numeroPedido = Math.floor(Math.random() * 90000) + 10000;

  let listaItens = "";
  for (let i = 0; i < carrinho.length; i++) {
    const p = buscarProduto(carrinho[i].id);
    if (p != null) {
      listaItens += "<li>" + carrinho[i].quantidade + "x " + p.nome + "</li>";
    }
  }

  const total = formatarPreco(calcularTotal());

  const confirmacao = document.getElementById("confirmacao");
  confirmacao.innerHTML = `
    <h3 class="subtitulo-formulario">PEDIDO CONFIRMADO! 🐾</h3>
    <p>Obrigado, <strong id="conf-nome"></strong>!</p>
    <p>Pedido nº <strong>${numeroPedido}</strong></p>
    <ul>${listaItens}</ul>
    <p>Total: <strong>${total}</strong></p>
    <p>Pagamento: <span id="conf-pagamento"></span></p>
    <p>Entrega em: <span id="conf-endereco"></span></p>
    <p class="nota">Isto foi apenas uma simulação: nenhum pagamento foi feito.</p>
    <a class="botao" href="${pasta}produtos.html">Continuar comprando</a>
  `;

  document.getElementById("conf-nome").textContent = nome;
  document.getElementById("conf-pagamento").textContent = pagamento;
  document.getElementById("conf-endereco").textContent = endereco;

  salvarCarrinho([]);
  document.getElementById("area-carrinho").classList.add("escondido");
  document.getElementById("checkout").classList.add("escondido");
  confirmacao.classList.remove("escondido");
  window.scrollTo(0, 0);
}

atualizarContador();

const parametrosUrl = new URLSearchParams(window.location.search);
let categoriaInicial = parametrosUrl.get("categoria");
if (categorias[categoriaInicial] == undefined) {
  categoriaInicial = "todos";
}

mostrarCatalogo(categoriaInicial);
mostrarDestaques();
mostrarProduto();
mostrarCarrinho();