// ==============================
// 1. DADOS
// ==============================
// Lê as notas salvas no navegador. Se não existir nada, começa com lista vazia.
let notas = JSON.parse(localStorage.getItem("notas")) || [];

// ==============================
// 2. ELEMENTOS DA PÁGINA
// ==============================
const app = document.getElementById("notesApp");
const botaoAdd = document.getElementById("addNote");
const molde = document.getElementById("noteTemplate");

// Cria um container só para as notas (assim dá para limpar sem apagar o botão +)
const lista = document.createElement("div");
app.appendChild(lista);

// ==============================
// 3. FUNÇÕES
// ==============================

// Salva o array inteiro no navegador
function salvar() {
  localStorage.setItem("notas", JSON.stringify(notas));
}

// Desenha todas as notas na tela a partir do array
function renderizar() {
  lista.innerHTML = ""; // limpa antes de redesenhar

  notas.forEach(function (nota) {
    // Clona o molde do <template>
    const clone = molde.content.cloneNode(true);

    // Pega as partes DENTRO do clone
    const data = clone.querySelector(".date");
    const texto = clone.querySelector("textarea");
    const iconeCheck = clone.querySelector(".fa-check");
    const iconeLapis = clone.querySelector(".fa-pencil");
    // const lixeira = clone.querySelector(".fa-trash-o");  // use no passo "excluir"

    // Preenche com os dados da nota
    data.textContent = new Date(nota.criadaEm).toLocaleString("pt-BR");
    texto.value = nota.texto;

    // Começa mostrando o ✓ e escondendo o ✎
    iconeLapis.hidden = true;

    // Enquanto o usuário edita, mostra ✎; ao sair, volta o ✓
    texto.addEventListener("focus", function () {
      iconeCheck.hidden = true;
      iconeLapis.hidden = false;
    });
    texto.addEventListener("blur", function () {
      iconeCheck.hidden = false;
      iconeLapis.hidden = true;
    });

    // A cada letra digitada, atualiza a nota e salva
    texto.addEventListener("input", function () {
      nota.texto = texto.value;
      salvar();
    });

    // TODO (próximo passo): ao clicar na lixeira, remover a nota pelo id
    // usando notas.filter(...), depois salvar() e renderizar().

    lista.appendChild(clone);
  });
}

// Cria uma nota nova
function adicionarNota() {
  const novaNota = {
    id: Date.now(), // serve como id único
    texto: "",
    criadaEm: Date.now(),
  };

  notas.push(novaNota);
  salvar();
  renderizar();
}

// ==============================
// 4. EVENTOS E INÍCIO
// ==============================
botaoAdd.addEventListener("click", adicionarNota);

renderizar(); // desenha as notas salvas assim que a página abre