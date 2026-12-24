const CHAVE_STORAGE = "lembraNiverLista";

function obterAniversarios() {
  try {
    const dados = localStorage.getItem(CHAVE_STORAGE);
    return dados ? JSON.parse(dados) : [];
  } catch {
    return [];
  }
}

function salvarAniversarios(lista) {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
}

function formatarData(dataIso) {
  if (!dataIso) return "";
  const partes = dataIso.split("-");
  if (partes.length !== 3) return dataIso;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function configurarCadastro() {
  const form = document.getElementById("form-niver");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeInput = document.getElementById("nome");
    const dataInput = document.getElementById("data");
    const nome = nomeInput ? nomeInput.value.trim() : "";
    const data = dataInput ? dataInput.value : "";

    if (!nome || !data) return;

    const lista = obterAniversarios();
    lista.push({ id: Date.now(), nome, data });
    salvarAniversarios(lista);

    window.location.href = "lista.html";
  });
}

function renderizarLista() {
  const ul = document.getElementById("lista-niver");
  if (!ul) return;

  const lista = obterAniversarios();
  ul.innerHTML = "";

  if (lista.length === 0) {
    const vazio = document.createElement("li");
    vazio.textContent = "Nenhum aniversário cadastrado ainda.";
    ul.appendChild(vazio);
    return;
  }

  lista.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nome} — ${formatarData(item.data)} `;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.addEventListener("click", () => {
      const atualizada = obterAniversarios().filter((n) => n.id !== item.id);
      salvarAniversarios(atualizada);
      renderizarLista();
    });

    li.appendChild(botaoExcluir);
    ul.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarCadastro();
  renderizarLista();
});
