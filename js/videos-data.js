// Cada vídeo é uma "pedra" no caminho. Para adicionar um novo episódio,
// copie um objeto, troque o youtubeId e preencha a sinopse.
const VIDEOS = [
  {
    id: "ep01",
    number: 1,
    titleJp: "簡単な言葉の力",
    titlePt: "O poder das palavras simples",
    youtubeId: "wDs9ug94C1s",
    duration: "17 min",
    level: "N5",
    tags: ["は", "へ", "に", "どこ・何・いくら", "じゃない / ではありません", "好き"],
    synopsis:
      "Um podcast (estilo NotebookLM) em imersão total no japonês, com dois apresentadores conversando sobre um mesmo material: um punhado de frases básicas de N5. A pergunta central é provocadora: e se, a partir de amanhã, você só pudesse usar palavras simples — as mesmas que uma criança usa? Os dois concluem que o básico não é uma versão “incompleta” do idioma, e sim o alicerce (土台) da comunicação de verdade.\n\nEles percorrem, com calma, cada peça desse alicerce: o は como a placa que anuncia \"agora eu vou falar sobre isto\"; へ e に como direção e como um alfinete cravado num mapa, marcando onde e quando você está (明日日本へ行きます, 5時半に起きます); os interrogativos どこ・何・いくら, que sozinhos soam como um interrogatório policial e por isso precisam vir amortecidos por uma pequena observação sobre o tempo (今日はいい天気ですね) antes da pergunta em si; a diferença entre じゃない (casual, aproxima) e ではありません (formal, mantém distância) como um controle fino da proximidade emocional entre as pessoas; e, por fim, como compartilhar gostos simples e presentes (好き, あげる, もらう) é o que realmente aproxima duas pessoas, mesmo entre adultos.\n\nA conclusão que fica: fluência de verdade não é ter um vocabulário difícil — é a coragem de abrir o coração usando as poucas palavras que você já tem.",
  },
];
