let produtos = [
  { id: 1, nome: "teclado", categoria: "Eletrônicos", estoque: 5, preco: 100 },
];

let btnCadastrar = document.getElementById("cadastrarProduto");
let listaProdutos = document.getElementById("listaProdutos");
let totalProdutos = document.getElementById("totalProdutos");
let totalEstoque = document.getElementById("totalEstoque");
let estoqueBaixo = document.getElementById("estoqueBaixo");

let Editando = false;
let idEditando = null;
let proximoId = 2;

btnCadastrar.addEventListener("click", function () {
  let nome = document.getElementById("nomeProduto").value;
  let categoria = document.getElementById("categoriaProduto").value;
  let estoque = Number(document.getElementById("quantidadeProduto").value);
  let preco = Number(document.getElementById("precoProduto").value);

  if (
    nome !== "" &&
    categoria !== "" &&
    document.getElementById("quantidadeProduto").value !== "" &&
    document.getElementById("precoProduto").value !== ""
  ) {
    if (!Editando) {
      let novoProduto = {
        id: proximoId++,
        nome,
        categoria,
        estoque,
        preco,
      };

      produtos.push(novoProduto);
    } else {
      let produtoEncontrado = produtos.find(
        (produto) => produto.id === idEditando,
      );

      produtoEncontrado.nome = nome;
      produtoEncontrado.categoria = categoria;
      produtoEncontrado.estoque = estoque;
      produtoEncontrado.preco = preco;

      Editando = false;
      idEditando = null;

      btnCadastrar.textContent = "Cadastrar";

      document.getElementById("nomeProduto").value = "";
      document.getElementById("categoriaProduto").value = "";
      document.getElementById("quantidadeProduto").value = "";
      document.getElementById("precoProduto").value = "";
    }
  } else {
    alert("Coloque todas as informações!");
    return;
  }

  mostrarProdutos();
});

function mostrarProdutos() {
  listaProdutos.innerHTML = ``;

  for (let produto of produtos) {

    let classeEstoque = "";

    if (produto.estoque <= 5) {
        classeEstoque = "estoqueBaixo";
    }


    listaProdutos.innerHTML += `
            <li class="produto ${classeEstoque}">
    <div>
        <h3>${produto.nome}</h3>
        <p">Categoria: ${produto.categoria}</p>
        <p>Quantidade: ${produto.estoque}</p>
        <p>Preço: R$${produto.preco.toFixed(2)}</p>
    </div>

    <div class="acoes">
        <button class="editar" onclick="editar(${produto.id})">Editar</button>
        <button class="excluir" onclick="excluir(${produto.id})">Excluir</button>
    </div>
</li>
        `;

  }

  totalProdutos.textContent = produtos.length;

  let estoqueTotal = 0;

  for (let produto of produtos) {
    estoqueTotal += produto.estoque;
  }

  totalEstoque.textContent = estoqueTotal;


let Baixo = 0;

for(let produto of produtos){
  if(produto.estoque <= 5 ){
    Baixo++;
  }
}

estoqueBaixo.textContent = Baixo


}

function editar(id) {
  let produtoEncontrado = produtos.find((produto) => {
    return produto.id === id;
  });

  idEditando = id;
  Editando = true;

  document.getElementById("nomeProduto").value = produtoEncontrado.nome;
  document.getElementById("categoriaProduto").value =
    produtoEncontrado.categoria;
  document.getElementById("quantidadeProduto").value =
    produtoEncontrado.estoque;
  document.getElementById("precoProduto").value = produtoEncontrado.preco;

  btnCadastrar.textContent = `Salvar`;
}

function excluir(id) {
  produtos = produtos.filter((produto) => produto.id !== id);

  mostrarProdutos();
}

mostrarProdutos();
