function pegarTarefas() {
  return JSON.parse(localStorage.getItem("tarefas")) || [];
}

function salvarBanco(tarefas) {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function salvar() {
  const tarefas = pegar();

  tarefas.push({
    id: Date.now(),
    nome: nome.value,
    inicio: inicio.value,
    fim: fim.value,
    descricao: descricao.value,
    imagem: imagem.value || "https://via.placeholder.com/300"
  });

  salvarBanco(tarefas);
  listar();
}

function listar() {
  const lista = document.getElementById("lista");
  const tarefas = pegar();

  lista.innerHTML = "";

  tarefas.forEach(t => {
    lista.innerHTML += `
      <div class="card">
        <img src="${t.imagem}" style="width:100%; border-radius:10px;">

        <h3>${t.nome}</h3>
        <p>${t.inicio} até ${t.fim}</p>

        <button onclick="ver(${t.id})">Ver</button>
        <button onclick="excluir(${t.id})">Excluir</button>
      </div>
    `;
  });
}

function excluir(id) {
  let tarefas = pegarTarefas();

  tarefas = tarefas.filter(t => t.id !== id);

  salvarBanco(tarefas);
  listar();
}

function ver(id) {
  const tarefas = pegarTarefas();
  const tarefa = tarefas.find(t => t.id === id);

  if (tarefa) {
    alert(tarefa.descricao || "Sem descrição");
  }
}
function limpar() {
  document.getElementById("nome").value = "";
  document.getElementById("inicio").value = "";
  document.getElementById("fim").value = "";
  document.getElementById("descricao").value = "";
}

document.addEventListener("DOMContentLoaded", listar);