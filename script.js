// SCRIPT.JS - PABEDU

document.addEventListener("DOMContentLoaded", () => {

  // CUPOM
  const cupomBtn = document.querySelector(".cupom-area button");

  if (cupomBtn) {
    cupomBtn.addEventListener("click", () => {
      const cupomInput = document.querySelector(".cupom-area input");

      if (cupomInput.value.trim().toUpperCase() === "PABEDU10") {
        alert("Cupom aplicado com sucesso! Você ganhou 10% OFF 💜");
      } else {
        alert("Cupom inválido.");
      }
    });
  }

  // STATUS (versão inicial visual)
  const statusBtn = document.querySelector(".status-card button");

  if (statusBtn) {
    statusBtn.addEventListener("click", () => {
      window.location.href = "avaliacao.html";
    });
  }

  // ADICIONAR PEDIDO
  const pedidoBtn = document.querySelector(".resumo button");

  if (pedidoBtn) {
    pedidoBtn.addEventListener("click", () => {

      const tamanho = document.getElementById("tamanho")?.value || "Não definido";
      const tipo = document.getElementById("tipoAcai")?.value || "Não definido";

      const adicionais = [];
      document.querySelectorAll(".adicionais input:checked").forEach(item => {
        adicionais.push(item.parentElement.innerText.trim());
      });

      const observacao = document.getElementById("observacao")?.value || "";

      const pedido = {
        tamanho,
        tipo,
        adicionais,
        observacao
      };

      localStorage.setItem("pedido", JSON.stringify(pedido));

      window.location.href = "pedido.html";
    });
  }



  // MOSTRAR PEDIDO
  const resumoPedido = document.querySelector(".pedido-resumo");

  if (resumoPedido) {
    const pedido = JSON.parse(localStorage.getItem("pedido"));

    if (pedido) {
      resumoPedido.innerHTML = `
        <h2>Resumo do Pedido</h2>
        <p><strong>Tamanho:</strong> ${pedido.tamanho}</p>
        <p><strong>Açaí:</strong> ${pedido.tipo}</p>
        <p><strong>Adicionais:</strong> ${pedido.adicionais.length ? pedido.adicionais.join(", ") : "Nenhum"}</p>
        <p><strong>Observações:</strong> ${pedido.observacao || "Nenhuma"}</p>
      `;
    }
  }

});

// CONFIGURAÇÕES TEMPORÁRIAS (ADMINISTRADOR PODERÁ ALTERAR)
const configuracaoLoja = {
  tamanhos: {
    "330ml": 0,
    "550ml": 0,
    "700ml": 0,
    "1100ml Marmita": 0
  },

  adicionalPreco: 0
};

// PREÇO DINÂMICO
function atualizarTotal() {
  const tamanho = document.getElementById("tamanho");
  const totalElemento = document.querySelector(".resumo h3");

  if (!tamanho || !totalElemento) return;

  let total = configuracaoLoja.tamanhos[tamanho.value] || 0;

  const adicionaisSelecionados = document.querySelectorAll(".adicionais input:checked");

  total += adicionaisSelecionados.length * configuracaoLoja.adicionalPreco;

  totalElemento.innerHTML = `🛒 Total: R$ ${total.toFixed(2).replace(".", ",")}`;
}

// EVENTOS
document.addEventListener("DOMContentLoaded", () => {
  const tamanho = document.getElementById("tamanho");
  const adicionais = document.querySelectorAll(".adicionais input");

  if (tamanho) {
    tamanho.addEventListener("change", atualizarTotal);
  }

  adicionais.forEach(item => {
    item.addEventListener("change", atualizarTotal);
  });
});

// SALVAR PRODUTO
function salvarProduto() {
  const nome = document.getElementById("nomeProduto")?.value;
  const categoria = document.getElementById("categoriaProduto")?.value;
  const preco = document.getElementById("precoProduto")?.value;

  if (!nome || !preco) {
    alert("Preencha nome e preço.");
    return;
  }

  const produto = {
    nome,
    categoria,
    preco
  };

  let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  produtos.push(produto);

  localStorage.setItem("produtos", JSON.stringify(produtos));

  alert("Produto salvo com sucesso! 💜");

  mostrarProdutos();

  document.getElementById("nomeProduto").value = "";
  document.getElementById("precoProduto").value = "";
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
  const lista = document.getElementById("listaProdutos");

  if (!lista) return;

  const produtos = JSON.parse(localStorage.getItem("produtos")) || [];

  lista.innerHTML = "";

  produtos.forEach(produto => {
    lista.innerHTML += `
      <div class="card">
        <h3>${produto.nome}</h3>
        <p>${produto.categoria}</p>
        <p>R$ ${Number(produto.preco).toFixed(2).replace(".", ",")}</p>
      </div>
    `;
  });
}

// CARREGAR AO ABRIR
document.addEventListener("DOMContentLoaded", mostrarProdutos);

// CRIAR CONTA CLIENTE
function criarContaCliente() {
  const nome = document.getElementById("nomeCliente")?.value;
  const telefone = document.getElementById("telefoneCliente")?.value;
  const senha = document.getElementById("senhaCliente")?.value;

  if (!nome || !telefone || !senha) {
    alert("Preencha todos os campos.");
    return;
  }

  const cliente = {
    nome,
    telefone,
    senha
  };

  localStorage.setItem("cliente", JSON.stringify(cliente));

  alert("Conta criada com sucesso! 💜");

  window.location.href = "cardapio.html";
}

// LOGIN ADMIN
function loginAdmin() {
  const usuario = document.getElementById("adminUsuario")?.value;
  const senha = document.getElementById("adminSenha")?.value;

  // LOGIN PADRÃO TEMPORÁRIO
  if (usuario === "admin" && senha === "pabedu123") {
    alert("Login administrativo realizado! 💼");

    window.location.href = "admin.html";
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

// CLIENTE - CRIAR CONTA
function criarContaCliente() {
  const nome = document.getElementById("nomeCliente").value;
  const telefone = document.getElementById("telefoneCliente").value;
  const senha = document.getElementById("senhaCliente").value;

  if (!nome || !telefone || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  const cliente = {
    nome,
    telefone,
    senha
  };

  localStorage.setItem("clientePabedu", JSON.stringify(cliente));

  alert("Conta criada com sucesso! Agora faça login.");
}

// CLIENTE - LOGIN
function loginCliente() {
  const telefone = document.getElementById("telefoneCliente").value;
  const senha = document.getElementById("senhaCliente").value;

  const clienteSalvo = JSON.parse(localStorage.getItem("clientePabedu"));

  if (!clienteSalvo) {
    alert("Nenhuma conta encontrada. Crie sua conta primeiro.");
    return;
  }

  if (
    telefone === clienteSalvo.telefone &&
    senha === clienteSalvo.senha
  ) {
    alert("Login realizado com sucesso!");
    window.location.href = "cardapio.html";
  } else {
    alert("Telefone ou senha incorretos.");
  }
}