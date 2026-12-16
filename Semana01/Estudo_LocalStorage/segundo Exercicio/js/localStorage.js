let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let listaTarefas = document.getElementById("listaTarefas");
let btnCadastrar = document.getElementById("btnCadastrar");
let proximoId = 2;
let editando = false;
let idEditando = null;


  btnCadastrar.addEventListener("click", function () {
    let nome = document.getElementById("nomeTarefa").value;
    let categoria = document.getElementById("categoriaTarefa").value;

    if (!editando) {
      let novaTarefa = {
        id: proximoId++,
        nome,
        categoria,
      };

      document.getElementById("nomeTarefa").value = ``;
      categoria = document.getElementById("categoriaTarefa").value = ``;

      tarefas.push(novaTarefa);
    } else {
      let tarefaEncontrada = tarefas.find((tarefa) => {
        return tarefa.id === idEditando;
      });

      tarefaEncontrada.nome = nome;
      tarefaEncontrada.categoria = categoria;


      document.getElementById("nomeTarefa").value = ``;
      categoria = document.getElementById("categoriaTarefa").value = ``;

      btnCadastrar.textContent = `Cadastrar Tarefa`
      editando = false;
      idEditando = null
      
    }
    
    mostrarTarefas();
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  });


function editarTarefa(id) {
  let tarefaEncontrada = tarefas.find((tarefa) => {
    return tarefa.id === id;
  });


  idEditando = id;
  editando = true;
  document.getElementById("nomeTarefa").value = tarefaEncontrada.nome;
  categoria = document.getElementById("categoriaTarefa").value =
    tarefaEncontrada.categoria;

  btnCadastrar.textContent = `Salvar alterações`;
}

function deletarTarefa(id){
    tarefas = tarefas.filter((tarefa) => {return tarefa.id !== id})

    mostrarTarefas()
    localStorage.setItem(("tarefas"), JSON.stringify(tarefas))
}



function mostrarTarefas() {
  listaTarefas.innerHTML = ``;

  for (let tarefa of tarefas) {
    listaTarefas.innerHTML += `
            <p>categoria: ${tarefa.categoria}</p>
            <p>Nome: ${tarefa.nome}</p>

            <button class="deletarTarefa" onclick="deletarTarefa(${tarefa.id})">deletar</button>
            <button class="editarTarefa" onclick="editarTarefa(${tarefa.id})">editar</button>
        `;
  }
}


mostrarTarefas();
