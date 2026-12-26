let agendamentos = [];

let btnAdicionar = document.getElementById("adicionar");

let listaAgendamentos = document.getElementById("listaAgendamentos");

let idEditando = null;
let editando = false;
let proximoId = 1;

btnAdicionar.addEventListener("click", () => {
  let nome = document.getElementById("nome").value;
  let data = document.getElementById("data").value;
  let horario = document.getElementById("horario").value;
  let descricao = document.getElementById("descricao").value;

  if (
    !editando &&
    nome !== `` &&
    data !== `` &&
    horario !== `` &&
    descricao !== ``
  ) {
    let novoAgendamento = {
      id: proximoId,
      nome,
      data,
      horario,
      descricao,
    };

    proximoId++;
    agendamentos.push(novoAgendamento);

    document.getElementById("nome").value = ``;
    document.getElementById("data").value = ``;
    document.getElementById("horario").value = ``;
    document.getElementById("descricao").value = ``;
  } else if (
    editando &&
    nome !== `` &&
    data !== `` &&
    horario !== `` &&
    descricao !== ``
  ) {
    let agendaEncontrada = agendamentos.find(
      (agenda) => agenda.id === idEditando,
    );

    agendaEncontrada.nome = nome;
    agendaEncontrada.data = data;
    agendaEncontrada.horario = horario;
    agendaEncontrada.descricao = descricao;
    editando = false;
    idEditando = null;

    btnAdicionar.textContent = `Adicionar agendamento`;

    document.getElementById("nome").value = "";
    document.getElementById("data").value = "";
    document.getElementById("horario").value = "";
    document.getElementById("descricao").value = "";
  }

  mostrarAgendamentos();
});

function mostrarAgendamentos() {
  listaAgendamentos.innerHTML = ``;

  for (let agenda of agendamentos) {
    listaAgendamentos.innerHTML += `

    <div class="agendamento">

        <span class="id">${agenda.id}</span>

        <span class="nome">${agenda.nome}</span>

        <span class="data">${agenda.data}</span>

        <span class="horario">${agenda.horario}</span>

        <span class="descricao">${agenda.descricao}</span>

        <div class="acoes">
    <button class="editar" onclick="editar(${agenda.id})">
        Editar
    </button>

    <button class="excluir" onclick="deletar(${agenda.id})">
        Excluir
    </button>
</div>
    </div>
`;
  }
}

function deletar(id) {
  agendamentos = agendamentos.filter((agenda) => agenda.id !== id);

  mostrarAgendamentos();
}

function editar(id) {
  let agendaEncontrada = agendamentos.find((agenda) => agenda.id === id);

  idEditando = id;
  editando = true;

  document.getElementById("nome").value = agendaEncontrada.nome;
  document.getElementById("data").value = agendaEncontrada.data;
  document.getElementById("horario").value = agendaEncontrada.horario;
  document.getElementById("descricao").value = agendaEncontrada.descricao;

  btnAdicionar.textContent = "salvar Alterações";

  mostrarAgendamentos();
}

mostrarAgendamentos();
