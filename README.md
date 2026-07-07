# 日本語道 (Nihongo-dou) — site pessoal de imersão N5

Site estático (HTML/CSS/JS puro, sem build) para acompanhar seus vídeos de
imersão em japonês N5, com uma aba de anotações livre (estilo Figma/corkboard).

## Estrutura

```
index.html          → lista dos vídeos (caminho de pedras)
notes.html           → quadro de anotações livre
css/styles.css       → todo o visual (tema pastel)
js/videos-data.js    → SEUS VÍDEOS ficam aqui
js/app.js            → renderiza a lista de vídeos
js/notes.js          → lógica do quadro de anotações
```

## Como adicionar um novo vídeo

Abra `js/videos-data.js` e copie um bloco dentro do array `VIDEOS`:

```js
{
  id: "ep02",
  number: 2,
  titleJp: "título em japonês",
  titlePt: "título em português",
  youtubeId: "COLOQUE_O_ID_DO_YOUTUBE_AQUI", // da URL youtube.com/watch?v=ESTE_ID
  duration: "12 min",
  level: "N5",
  tags: ["は", "です/ます", "..."],
  synopsis: "Seu resumo/sinopse aqui. Pode usar \n\n para quebrar em parágrafos.",
},
```

Salve o arquivo — a lista na página inicial atualiza sozinha, sem precisar
mexer no HTML.

> Dica: mande a transcrição para o Claude sempre que quiser gerar a sinopse
> de um novo episódio antes de colar aqui.

## Anotações (aba "Anotações")

- **+ Nova nota** ou duplo-clique no quadro vazio → cria uma nota.
- Arraste pela **barra de cima** da nota para movê-la.
- Arraste o **cantinho inferior direito** para redimensionar.
- Arraste uma área vazia do quadro para **fazer pan** (mover a câmera).
- Use os botões **+ / −** (ou scroll do mouse) para **zoom**.
- **Centralizar** volta a câmera para o início.
- Tudo é salvo automaticamente no `localStorage` do navegador — ou seja,
  fica salvo no aparelho onde você está usando. Se abrir em outro
  celular/computador, começará um quadro vazio ali (não sincroniza entre
  dispositivos, pois é um site estático sem servidor/banco de dados).
- Se você chegar em `notes.html` clicando em "Abrir anotações deste
  episódio" a partir de um vídeo, as notas criadas ali ganham uma
  etiquetinha com o id do episódio (ex: `ep01`), só para te ajudar a
  organizar — mas todas aparecem juntas no mesmo quadro.

## Publicando no GitHub Pages

1. Crie um repositório novo no GitHub (pode ser privado, o GitHub Pages
   funciona nos dois casos — se privado, precisa de conta paga para Pages
   público; se quiser de graça e sem se preocupar, deixe público).
2. Suba todos esses arquivos para a raiz do repositório (via `git push` ou
   arrastando pela interface web do GitHub).
3. Vá em **Settings → Pages**.
4. Em "Source", selecione a branch `main` (ou `master`) e a pasta `/root`.
5. Salve. Em alguns minutos o site estará em
   `https://SEU_USUARIO.github.io/NOME_DO_REPOSITORIO/`.
6. Adicione esse link à tela inicial do seu celular (Safari/Chrome →
   "Adicionar à tela de início") para abrir como se fosse um app.

## Rodando localmente antes de publicar

Como é tudo estático, basta abrir `index.html` no navegador. Se preferir
servir por HTTP (recomendado, alguns navegadores bloqueiam certas coisas em
`file://`), com Python instalado:

```bash
python3 -m http.server 8000
```

E acesse `http://localhost:8000`.
