let solicitacoes = JSON.parse(localStorage.getItem("dados")) || [];
let usuario = "";

function salvarDados() {
  localStorage.setItem("dados", JSON.stringify(solicitacoes));
}

function login() {
  usuario = document.getElementById("tipoUsuario").value;

  document.getElementById("loginBox").style.display = "none";
  document.getElementById("sistema").style.display = "block";

  // esconder/mostrar conforme tipo
  if (usuario === "admin") {
    document.getElementById("formulario").style.display = "none";
    document.getElementById("filtroBox").style.display = "block";
  } else {
    document.getElementById("formulario").style.display = "block";
    document.getElementById("filtroBox").style.display = "none";
  }

  atualizarTela();
}

function adicionarSolicitacao() {
  let tipo = document.getElementById("tipo").value;
  let rua = document.getElementById("rua").value;
  let bairro = document.getElementById("bairro").value;

  if (rua === "" || bairro === "") {
    alert("Preencha rua e bairro!");
    return;
  }

  solicitacoes.push({
    tipo,
    rua,
    bairro,
    status: "Solicitado"
  });

  salvarDados();

  // mensagem de sucesso
  alert("Solicitação enviada com sucesso!");

  // limpar campos
  document.getElementById("rua").value = "";
  document.getElementById("bairro").value = "";

  atualizarTela();
}

function atualizarTela() {
  atualizarLista();
  atualizarResumo();
}

function atualizarLista(filtro = "") {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  solicitacoes.forEach((s, index) => {

    if (!s.bairro.toLowerCase().includes(filtro.toLowerCase())) return;

    let botoes = "";

    if (usuario === "admin") {
      botoes += `<button onclick="mudarStatus(${index})">Status</button>`;
      botoes += `<button onclick="excluir(${index})">Excluir</button>`;
    }

    lista.innerHTML += `
      <div class="lista-item">
        <p><strong>${s.tipo}</strong> - ${s.rua}, ${s.bairro}</p>
        <p>${s.status}</p>
        ${botoes}
      </div>
    `;
  });
}

function mudarStatus(index) {
  let atual = solicitacoes[index].status;

  if (atual === "Solicitado") {
    solicitacoes[index].status = "Em andamento";
  } else if (atual === "Em andamento") {
    solicitacoes[index].status = "Resolvido";
  } else {
    solicitacoes[index].status = "Solicitado";
  }

  salvarDados();
  atualizarTela();
}

function excluir(index) {
  if (confirm("Deseja excluir?")) {
    solicitacoes.splice(index, 1);
    salvarDados();
    atualizarTela();
  }
}

function atualizarResumo() {
  let resumo = document.getElementById("resumo");
  resumo.innerHTML = "";

  let contagem = {};

  solicitacoes.forEach(s => {
    contagem[s.bairro] = (contagem[s.bairro] || 0) + 1;
  });

  for (let bairro in contagem) {
    resumo.innerHTML += `<p>${bairro}: ${contagem[bairro]}</p>`;
  }
}

function filtrar() {
  let valor = document.getElementById("filtro").value;
  atualizarLista(valor);
}