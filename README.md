📝 Bloco de Notas

Um bloco de notas simples feito com HTML, CSS e JavaScript puro, sem frameworks. As notas ficam salvas no próprio navegador, então continuam lá mesmo depois de fechar a página.

<!-- Dica: adicione um print da tela aqui ![Captura de tela do Bloco de Notas](screenshot.png) -->
✨ Funcionalidades
Criar notas novas com o botão +
Editar o texto diretamente na nota
Salvamento automático a cada letra digitada
Data e hora de criação em cada nota
Ícone que alterna entre ✓ (salvo) e ✎ (editando)
Layout responsivo, com visual de caderno pautado
🛠️ Tecnologias
HTML5, usando a tag <template> como molde para cada nota
CSS3, com grid, gradientes e media queries
JavaScript (ES6), sem bibliotecas
localStorage, para guardar as notas no navegador
Font Awesome 4.7, para os ícones (via CDN)
📁 Estrutura do projeto
.
├── index.html   # estrutura da página e o template da nota
├── style.css    # estilos
└── script.js    # lógica: criar, renderizar, editar e salvar notas
🚀 Como executar

Não precisa instalar nada.

Clone o repositório:
bash
git clone https://github.com/seu-usuario/seu-repositorio.git
Entre na pasta:
bash
cd seu-repositorio
Abra o arquivo index.html no navegador (duplo clique ou arraste para a janela).

O Font Awesome é carregado por CDN, então é preciso estar conectado à internet para ver os ícones.

🧠 Como funciona
As notas são guardadas em um array de objetos (id, texto, criadaEm).
A função renderizar() limpa a lista e desenha cada nota clonando o <template> do HTML.
Qualquer mudança (criar ou editar) atualiza o array e chama salvar(), que grava tudo no localStorage com JSON.stringify.
Ao abrir a página, o JSON.parse carrega as notas salvas e a tela é redesenhada.

