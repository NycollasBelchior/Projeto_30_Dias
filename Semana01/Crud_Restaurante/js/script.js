let pratos = [
  {
    id: 1,
    nome: "carne moida com molho de tomate",
    categoria: "Lanche",
    preco: 17.99,
    disponibilidade: "indisponivel",
  },
];
let listaPratos = document.getElementById("listaPratos");
let botaoCadastrar = document.getElementById("btnCadastrar");
let editando = false;
let idEditando = null;
let novoId = 2;

function mostrarPratos() {
  listaPratos.innerHTML = ``;
  for (let prato of pratos) {
    listaPratos.innerHTML += `
        <li class="prato">
                    <div>
                        <strong>${prato.categoria}</strong>
                        <h1>${prato.nome}</h1>
                    

                    <p>R$${prato.preco}</p>
                    <p>${prato.disponibilidade}</p>
                    </div>

                    <div>
                        <button onclick="editar(${prato.id})" class="botaoEditar">editar</button>
                        <button onclick="deletar(${prato.id})" class="botaoExcluir">excluir</button>
                    </div>
                </li>
        `;
  }
}

botaoCadastrar.addEventListener("click", function () {
  let nome = document.getElementById("nomePrato").value;
  let categoria = document.getElementById("categoriaPrato").value;
  let preco = Number(document.getElementById("precoPrato").value);
  let disponibilidade = document.getElementById("disponibilidadePrato").value;

  if (
    !editando && nome !== `` &&categoria !== `` && preco !== `` && disponibilidade !== ``) {
    let novoPrato = {
      id: novoId++,
      nome,
      categoria,
      preco,
      disponibilidade,
    };

    pratos.push(novoPrato);

    document.getElementById("nomePrato").value = ``;
    document.getElementById("categoriaPrato").value = ``;
    document.getElementById("precoPrato").value = ``;
    document.getElementById("disponibilidadePrato").value = ``;
  } else if (editando &&nome !== `` &&categoria !== `` &&preco !== `` &&disponibilidade !== ``){
    let pratoEncontrado = pratos.find((prato) => 
        prato.id === idEditando
    )

    pratoEncontrado.nome = nome;
    pratoEncontrado.categoria = categoria;
    pratoEncontrado.preco = preco;
    pratoEncontrado.disponibilidade = disponibilidade;

    document.getElementById("nomePrato").value = ``;
    document.getElementById("categoriaPrato").value = ``;
    document.getElementById("precoPrato").value = ``;
    document.getElementById("disponibilidadePrato").value = ``;

    editando = false;
    idEditando= null
    botaoCadastrar.textContent = `Cadastrar prato`
  }else{
    alert("preencha todos as informações!")
  }

  mostrarPratos();
});

function editar(id) {
  let pratoEncontrado = pratos.find((prato) => { return prato.id === id});
  idEditando = id;
  editando = true;

  document.getElementById("nomePrato").value = pratoEncontrado.nome
  document.getElementById("categoriaPrato").value = pratoEncontrado.categoria
  document.getElementById("precoPrato").value = pratoEncontrado.preco
  document.getElementById("disponibilidadePrato").value = pratoEncontrado.disponibilidade

  botaoCadastrar.textContent = `salvar alterações`
}

function deletar(id){
pratos = pratos.filter((prato) => 
prato.id !== id
)
mostrarPratos()
}

mostrarPratos();
