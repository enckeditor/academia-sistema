// ===== LOGIN =====
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "admin" && senha === "1234") {
      localStorage.setItem("logado", "true");
      window.location.href = "dashboard.html";
    } else {
      alert("Usuário ou senha incorretos!");
    }
  });
}

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem("logado");
  window.location.href = "index.html";
}

// ===== PROTEGE O DASHBOARD =====
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
  }
}

// ===== FUNÇÃO DE CADASTRO GENÉRICA (AGORA COM LOCALSTORAGE) =====
function criarCadastro(formId, tabelaId, campos) {
  const form = document.getElementById(formId);
  const tabela = document.getElementById(tabelaId);

  // Carrega dados salvos (se existirem)
  let dados = JSON.parse(localStorage.getItem(formId)) || [];

  // Atualiza tabela logo ao abrir
  atualizarTabela();

  // Adicionar novo item
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const novo = {};
    campos.forEach(campo => {
      novo[campo] = document.getElementById(campo).value;
      document.getElementById(campo).value = "";
    });
    dados.push(novo);
    salvarDados();
    atualizarTabela();
  });

  // Atualiza a tabela visualmente
  function atualizarTabela() {
    tabela.innerHTML = `
      <tr>
        ${campos.map(c => `<th>${formatarCampo(c)}</th>`).join('')}
        <th>Ações</th>
      </tr>
    `;
    dados.forEach((item, i) => {
      const linha = document.createElement("tr");
      linha.innerHTML = `
        ${campos.map(c => `<td>${item[c]}</td>`).join('')}
        <td>
          <button onclick="editarItem(${i}, '${formId}')">Editar</button>
          <button onclick="excluirItem(${i}, '${formId}')">Excluir</button>
        </td>
      `;
      tabela.appendChild(linha);
    });
  }

  // Função para salvar no localStorage
  function salvarDados() {
    localStorage.setItem(formId, JSON.stringify(dados));
  }

  // Expondo para as funções globais
  window[formId] = { dados, campos, atualizarTabela, salvarDados };
}

// ===== FUNÇÕES GLOBAIS =====
function editarItem(index, formId) {
  const { dados, campos, atualizarTabela, salvarDados } = window[formId];
  campos.forEach(c => document.getElementById(c).value = dados[index][c]);
  dados.splice(index, 1);
  salvarDados();
  atualizarTabela();
}

function excluirItem(index, formId) {
  const { dados, atualizarTabela, salvarDados } = window[formId];
  if (confirm("Tem certeza que deseja excluir este item?")) {
    dados.splice(index, 1);
    salvarDados();
    atualizarTabela();
  }
}

// ===== FORMATAÇÃO DOS CAMPOS (para cabeçalhos mais bonitos) =====
function formatarCampo(texto) {
  return texto
    .replace("Usuario", "Usuário")
    .replace("Aluno", "Aluno")
    .replace("Plano", "Plano")
    .replace(/([A-Z])/g, " $1");
}

// ===== INICIALIZAR CADASTROS =====
if (document.getElementById("formUsuarios")) {
  criarCadastro("formUsuarios", "listaUsuarios", ["nomeUsuario", "cargoUsuario"]);
  criarCadastro("formAlunos", "listaAlunos", ["nomeAluno", "idadeAluno"]);
  criarCadastro("formPlanos", "listaPlanos", ["tipoPlano", "valorPlano"]);
}
