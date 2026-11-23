# 📝 Bloco de Notas

Um bloco de notas simples feito com **HTML, CSS e JavaScript puro**, sem frameworks. As notas ficam salvas no próprio navegador, então continuam lá mesmo depois de fechar a página.

<!-- Dica: adicione um print da tela aqui
![Captura de tela do Bloco de Notas](screenshot.png)
-->

## ✨ Funcionalidades

- Criar notas novas com o botão **+**
- Editar o texto diretamente na nota
- Salvamento automático a cada letra digitada
- Data e hora de criação em cada nota
- Ícone que alterna entre ✓ (salvo) e ✎ (editando)
- Layout responsivo, com visual de caderno pautado

## 🛠️ Tecnologias

- **HTML5**, usando a tag `<template>` como molde para cada nota
- **CSS3**, com grid, gradientes e media queries
- **JavaScript (ES6)**, sem bibliotecas
- **localStorage**, para guardar as notas no navegador
- **Font Awesome 4.7**, para os ícones (via CDN)

## 📁 Estrutura do projeto

```
.
├── index.html   # estrutura da página e o template da nota
├── style.css    # estilos
└── script.js    # lógica: criar, renderizar, editar e salvar notas
```

## 🚀 Como executar

Não precisa instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```
2. Entre na pasta:
   ```bash
   cd seu-repositorio
   ```
3. Abra o arquivo `index.html` no navegador (duplo clique ou arraste para a janela).

> O Font Awesome é carregado por CDN, então é preciso estar conectado à internet para ver os ícones.

## 🧠 Como funciona

1. As notas são guardadas em um **array de objetos** (`id`, `texto`, `criadaEm`).
2. A função `renderizar()` limpa a lista e desenha cada nota clonando o `<template>` do HTML.
3. Qualquer mudança (criar ou editar) atualiza o array e chama `salvar()`, que grava tudo no `localStorage` com `JSON.stringify`.
4. Ao abrir a página, o `JSON.parse` carrega as notas salvas e a tela é redesenhada.

## 🗺️ Próximos passos

- [ ] Excluir notas
- [ ] Buscar notas pelo texto
- [ ] Ordenar por data (mais recentes primeiro)
- [ ] Suporte a Markdown no texto
- [ ] Tema escuro

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

Feito por Marcos, em Brasília, como projeto de estudo de JavaScript. 💙
