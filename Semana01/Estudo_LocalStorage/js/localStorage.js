let pessoas = JSON.parse(localStorage.getItem("pessoas")) || [];


let btnCadastrar= document.getElementById("cadastrar")
let pessoasLista = document.getElementById("pessoasLista");
let NovoId = 2
let idEditando = null;
let editando = false    

function mostrarPessoas(){
    pessoasLista.innerHTML = "";

    for(let pessoa of pessoas){
        pessoasLista.innerHTML += `
        <li>
            <p>${pessoa.nome} - ${pessoa.idade}</p>
            <button class="excluir" onclick="deletar(${pessoa.id})">
                    Excluir
                </button>

                <button class="editar" onclick="editar(${pessoa.id})">
                Editar
            </button>
        </li>
        `
    }
}

btnCadastrar.addEventListener("click", function(){
    let nome = document.getElementById("nome").value
    let idade = Number(document.getElementById("idade").value)

    if(!editando){
    
        let novaPessoa = {
            id: NovoId++,
            nome,
            idade
        }
        
        pessoas.push(novaPessoa)
    }else{
        let pessoaEncontrada = pessoas.find((pessoa) => pessoa.id === idEditando)

        pessoaEncontrada.nome = nome
        pessoaEncontrada.idade = idade
            
        document.getElementById("nome").value = ``
        document.getElementById("idade").value = ``

        editando = false
        idEditando = null
        btnCadastrar.textContent = `Adicionar pessoa` 

    }
    localStorage.setItem("pessoas", JSON.stringify(pessoas))
    mostrarPessoas()
})

function deletar(id){
    pessoas = pessoas.filter(pessoa => pessoa.id !== id)

    localStorage.setItem(("pessoas"), JSON.stringify(pessoas))

    mostrarPessoas()
}
 
function editar(id){
    let pessoaEncontrada = pessoas.find((pessoa) => {return pessoa.id === id})

    editando = true
    idEditando = id
    document.getElementById("nome").value = pessoaEncontrada.nome
    document.getElementById("idade").value = pessoaEncontrada.idade


     btnCadastrar.textContent = `salvar Alterações`   
      
}

mostrarPessoas()



