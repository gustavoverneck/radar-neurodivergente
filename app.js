(() => {
  "use strict";

  const AXES = {
    comunicacao: {
      id: "comunicacao",
      label: "Comunicação",
      fullName: "Comunicação & Entrelinhas",
      emoji: "💬",
      shortDesc: "Literalidade, leitura de subtextos, ensaio mental de conversas e energia gasta com papo furado.",
      badgeTitle: "Diretor(a) de Roteiro Mental",
      badgeDesc:
        "Você já ensaiou no chuveiro diálogos inteiros que nunca aconteceram — e ainda ganhou todas as discussões imaginárias. Entrelinhas vagas não são o seu idioma favorito; clareza é luxo."
    },
    sensorial: {
      id: "sensorial",
      label: "Sensorial",
      fullName: "Radar Sensorial",
      emoji: "🎧",
      shortDesc: "Sensibilidade a sons de fundo, luzes fortes, etiquetas de roupa, texturas de comida e ambientes cheios.",
      badgeTitle: "Ouvido Biônico em 4K",
      badgeDesc:
        "Você ouve o zumbido de um carregador na tomada do outro cômodo e declara guerra civil a qualquer etiqueta de camiseta. Fone com cancelamento de ruído devia ser patrimônio da humanidade."
    },
    rotina: {
      id: "rotina",
      label: "Rotinas",
      fullName: "Rotinas & Previsibilidade",
      emoji: "📅",
      shortDesc: "Conforto em rituais cotidianos, necessidade de saber o que esperar e atrito com mudanças bruscas de plano.",
      badgeTitle: "Guardião(ã) do Cardápio Prévio",
      badgeDesc:
        "Você olha o cardápio e as fotos do restaurante no Google antes de sair de casa. Se alguém solta um 'surpresa, mudamos os planos agora!', seu sistema operacional pede 15 minutos para reiniciar."
    },
    hiperfoco: {
      id: "hiperfoco",
      label: "Hiperfoco",
      fullName: "Hiperfoco & Profundidade",
      emoji: "🔍",
      shortDesc: "Mergulho intenso em temas específicos, percepção de padrões sutis e gosto por conversas profundas.",
      badgeTitle: "Enciclopédia das 2h da Manhã",
      badgeDesc:
        "Você piscou e de repente sabe a árvore genealógica completa de um tema aleatório. Se alguém perguntar sobre seu assunto favorito, você precisa se conter para não abrir um PowerPoint mental."
    },
    camuflagem: {
      id: "camuflagem",
      label: "Camuflagem",
      fullName: "Bateria Social & Camuflagem",
      emoji: "🔋",
      shortDesc: "Esforço consciente para parecer 'natural' em interações (masking) e necessidade de isolamento para recarregar.",
      badgeTitle: "Oscar de Melhor Atuação Social",
      badgeDesc:
        "Por fora parece super tranquilo(a); por dentro a CPU está em 99% calculando contato visual, sorriso e hora de acenar. Depois de um rolê, o modo avião por 48 horas é inegociável."
    }
  };

  const AXIS_ORDER = ["comunicacao", "sensorial", "rotina", "hiperfoco", "camuflagem"];

  const QUESTIONS = [
    // Comunicação & Entrelinhas (4)
    {
      axis: "comunicacao",
      tag: "💬 WhatsApp",
      text: "Quando alguém manda só um “ok.” com ponto final ou “precisamos conversar”, você passa vários minutos tentando decifrar o tom emocional oculto daquela mensagem.",
      hint: "Base psicológica: processamento de pragmática e pistas sociais implícitas."
    },
    {
      axis: "comunicacao",
      tag: "🗣️ Papo Furado",
      text: "Em conversas de elevador ou festas (o clássico “e aí, calor né?”), você sente que todo mundo recebeu um manual de diálogos menos você.",
      hint: "Base psicológica: custo cognitivo de conversas sociais não estruturadas (small talk)."
    },
    {
      axis: "comunicacao",
      tag: "📞 Ensaio Mental",
      text: "Antes de fazer uma ligação, pedir algo no balcão ou mandar um áudio importante, você ensaia mentalmente o roteiro inteiro — incluindo possíveis respostas.",
      hint: "Base psicológica: roteirização social (scripting) para reduzir imprevisibilidade."
    },
    {
      axis: "comunicacao",
      tag: "🎭 Entrelinhas",
      text: "Você já levou ao pé da letra uma frase que depois descobriu ser ironia, indireta ou só figura de linguagem — ou deu uma resposta super sincera a um “tudo bem?” protocolar.",
      hint: "Base psicológica: interpretação literal e preferência por comunicação direta."
    },

    // Radar Sensorial (4)
    {
      axis: "sensorial",
      tag: "🔊 Ouvido Biônico",
      text: "Você já percebeu o zumbido de uma lâmpada fluorescente, carregador na tomada ou geladeira enquanto todo mundo na sala jurava que estava tudo silencioso.",
      hint: "Base psicológica: hiperreatividade auditiva a ruídos de baixa intensidade."
    },
    {
      axis: "sensorial",
      tag: "👕 Texturas",
      text: "Etiquetas de roupa, costuras de meia ou certos tecidos conseguem roubar toda a sua atenção e estragar seu humor até você resolver o incômodo.",
      hint: "Base psicológica: sensibilidade tátil (RAADS-R / perfil sensorial)."
    },
    {
      axis: "sensorial",
      tag: "🍽️ Paladar & Textura",
      text: "Você tem opiniões muito fortes sobre a textura das comidas (não só o gosto) — ou já desistiu de comer algo porque “a consistência estava errada”.",
      hint: "Base psicológica: seletividade e processamento sensorial alimentar."
    },
    {
      axis: "sensorial",
      tag: "⚡ Sobrecarga",
      text: "Em shoppings lotados, restaurantes barulhentos ou sob luz branca muito forte, seu cérebro começa a drenar energia bem mais rápido do que o das pessoas ao redor.",
      hint: "Base psicológica: sobrecarga multissensorial em ambientes de alto estímulo."
    },

    // Rotinas & Previsibilidade (4)
    {
      axis: "rotina",
      tag: "🗺️ Reconhecimento",
      text: "Antes de ir a um restaurante ou lugar novo, você costuma olhar o cardápio, fotos do ambiente ou o trajeto no mapa para saber exatamente o que esperar.",
      hint: "Base psicológica: busca de previsibilidade para regular ansiedade antecipatória."
    },
    {
      axis: "rotina",
      tag: "📅 Plano Alterado",
      text: "Se você já montou mentalmente como seria o seu dia e alguém muda o plano de última hora (“bora sair agora!”), seu cérebro precisa de um tempo para processar o susto.",
      hint: "Base psicológica: rigidez cognitiva leve e necessidade de previsibilidade."
    },
    {
      axis: "rotina",
      tag: "☕ Rituais",
      text: "Você tem pequenos rituais de conforto no dia a dia: o mesmo lugar no sofá, a mesma caneca, a mesma sequência de tarefas ou comer o mesmo prato por semanas.",
      hint: "Base psicológica: autorregulação por meio de rotinas e padrões familiares."
    },
    {
      axis: "rotina",
      tag: "🔄 Transições",
      text: "Ter que interromper abruptamente algo em que você está concentrado(a) para mudar para outra tarefa totalmente diferente gera um atrito mental quase físico.",
      hint: "Base psicológica: custo de alternância de tarefas (inércia atencional)."
    },

    // Hiperfoco & Profundidade (4)
    {
      axis: "hiperfoco",
      tag: "🕳️ Toca do Coelho",
      text: "Quando um assunto novo captura sua curiosidade, você perde a noção do tempo e de repente são 2h30 da manhã e você virou especialista em um tema super específico.",
      hint: "Base psicológica: atenção monotrópica e interesses intensos."
    },
    {
      axis: "hiperfoco",
      tag: "🎤 Palestra Espontânea",
      text: "Você já teve que se segurar (ou nem conseguiu se segurar) para não dar uma aula empolgada de 30 minutos sobre um assunto que você ama.",
      hint: "Base psicológica: compartilhamento entusiasmado de interesses profundos (infodumping)."
    },
    {
      axis: "hiperfoco",
      tag: "🔍 Modo Detetive",
      text: "Você costuma reparar em padrões visuais, pequenos detalhes, erros de continuidade em filmes ou inconsistências que quase ninguém ao redor notou.",
      hint: "Base psicológica: atenção a detalhes e sistematização (AQ / Baron-Cohen)."
    },
    {
      axis: "hiperfoco",
      tag: "🌊 Profundidade",
      text: "Para você, uma conversa profunda de duas horas sobre um único tema fascinante é muito mais relaxante do que 15 minutos de conversa superficial.",
      hint: "Base psicológica: preferência por engajamento cognitivo profundo."
    },

    // Bateria Social & Camuflagem (4)
    {
      axis: "camuflagem",
      tag: "🔋 Bateria Social",
      text: "Depois de um evento social — mesmo quando você se divertiu de verdade! — você precisa de um tempo sagrado de silêncio ou solitude para recarregar.",
      hint: "Base psicológica: fadiga pós-social e recuperação de energia executiva."
    },
    {
      axis: "camuflagem",
      tag: "🎬 Direção de Cena",
      text: "Em conversas, você às vezes monitora conscientemente o próprio corpo (“estou olhando demais nos olhos? De menos? Agora é hora de sorrir ou balançar a cabeça?”).",
      hint: "Base psicológica: automonitoramento social consciente (CAT-Q)."
    },
    {
      axis: "camuflagem",
      tag: "🪞 Camaleão",
      text: "Você percebe que absorve jeitos de falar, expressões faciais ou frases prontas de personagens ou de pessoas ao redor para se enturmar com mais facilidade.",
      hint: "Base psicológica: assimilação e camuflagem social (masking / CAT-Q)."
    },
    {
      axis: "camuflagem",
      tag: "💻 CPU em 99%",
      text: "As pessoas costumam achar que você é super tranquilo(a) ou sociável, sem fazer ideia da quantidade de cálculo mental rodando nos bastidores.",
      hint: "Base psicológica: camuflagem compensatória frequentemente relatada por adultos."
    }
  ];

  const OPTIONS = [
    { value: 0, label: "Nada a ver comigo", sub: "Nunca ou quase nunca acontece" },
    { value: 1, label: "De vez em quando", sub: "Acontece, mas bem de leve" },
    { value: 2, label: "Quase sempre", sub: "Bem frequente no meu dia a dia" },
    { value: 3, label: "Me descreveu 100%", sub: "Fiquei até olhando pra câmera oculta" }
  ];

  const TIERS = [
    {
      min: 0,
      max: 14,
      emoji: "🌿",
      title: "Modo Neurotípico Raiz",
      subtitle: "Baixa presença de traços no radar (quase um personagem zen de novela)",
      characters: [
        { name: "Ted Lasso", origin: "Ted Lasso" },
        { name: "Joey Tribbiani", origin: "Friends" }
      ],
      fictionDesc:
        "Você entra em qualquer sala puxando assunto sobre o tempo sem suar frio, não ouve o transformador da rua e ainda topa um rolê surpresa na terça à noite. Energia pura de quem joga a vida no modo fluxo natural.",
      funny:
        "Você provavelmente consegue entrar num restaurante sem pesquisar o cardápio antes, não ouve o barulho da geladeira e ainda sobrevive a conversas de elevador sem precisar de dois dias úteis de recuperação. A ciência admira a sua paz interior — e confessa uma pontinha de inveja.",
      psych:
        "Sua pontuação indica baixa intensidade de traços associados ao espectro autista neste questionário. Isso sugere que você lida com ambientes sociais, mudanças de rotina e estímulos sensoriais com baixo custo cognitivo no dia a dia."
    },
    {
      min: 15,
      max: 26,
      emoji: "✨",
      title: "Exótico(a) no Tempo Livre",
      subtitle: "Presença leve de traços — aquele tempero diferenciado",
      characters: [
        { name: "Hermione Granger", origin: "Harry Potter" },
        { name: "Leslie Knope", origin: "Parks & Rec" }
      ],
      fictionDesc:
        "Você navega super bem no mundo social, mas tem suas listas secretas, opiniões fortíssimas sobre organização e momentos em que simplesmente precisa corrigir um detalhe técnico (com carinho, claro).",
      funny:
        "Você navega bem no mundo neurotípico, mas tem seus momentos clássicos: talvez uma etiqueta de blusa já tenha virado sua arqui-inimiga ou exista um assunto aleatório que você explica melhor que a Wikipédia. Nada fora da curva, só personalidade com especiarias.",
      psych:
        "Traços isolados — como preferências sensoriais, gosto por rotina ou hiperfocos pontuais — são muito comuns na população geral. A psicologia descreve isso como parte natural da diversidade cognitiva humana."
    },
    {
      min: 27,
      max: 38,
      emoji: "📡",
      title: "Sinal Forte na Antena",
      subtitle: "Presença moderada de traços — Clube do Hiperfoco & Fone de Ouvido",
      characters: [
        { name: "Newt Scamander", origin: "Animais Fantásticos" },
        { name: "Luna Lovegood", origin: "Harry Potter" }
      ],
      fictionDesc:
        "Um coração gigante, um universo inteiro rodando na cabeça e uma habilidade única de reparar no que ninguém viu. Você prefere conversas sinceras sobre suas paixões a qualquer festa barulhenta de papo furado.",
      funny:
        "Seu cérebro claramente roda um sistema operacional próprio: cheio de abas abertas, sensores bem calibrados e uma bateria social que pede carregador turbo. Grandes chances de você já ter ensaiado uma conversa no chuveiro esta semana e ter uma caneca favorita que ninguém pode encostar.",
      psych:
        "Sua pontuação reúne vários traços frequentemente relatados por pessoas neurodivergentes (incluindo TEA nível 1 de suporte, TDAH ou alta sensibilidade sensorial). Se esses padrões impactam seu cansaço ou rotina, conversar com um(a) psicólogo(a) pode trazer ótimo autoconhecimento."
    },
    {
      min: 39,
      max: 50,
      emoji: "🚀",
      title: "CPU Social em 99% & Radar 4K",
      subtitle: "Presença elevada de traços em múltiplos eixos",
      characters: [
        { name: "Abed Nadir", origin: "Community" },
        { name: "Sherlock Holmes", origin: "Sherlock" },
        { name: "Frieren", origin: "Frieren" }
      ],
      fictionDesc:
        "Observador(a) nível mestre, lê padrões como quem lê placa de rua e entende a vida através de sistemas, referências e interesses profundos. Entrelinhas vagas? Prefere uma boa análise técnica às 2h da manhã.",
      funny:
        "Se existia um manual secreto das regras sociais, você claramente não assinou o recebimento — mas compensa com um radar sensorial em resolução 4K, fidelidade absoluta a boas rotinas e a habilidade sobrenatural de virar especialista em qualquer tema às 2h30 da manhã. O masking trabalha dobrado, e o silêncio em casa é sagrado.",
      psych:
        "Pontuações nessa faixa mostram forte convergência com dimensões avaliadas em instrumentos de rastreio de autismo em adultos (como AQ, RAADS-R e CAT-Q). Embora este teste seja apenas informativo, se você se identificou muito, considerar uma avaliação neuropsicológica profissional pode ser bem esclarecedor."
    },
    {
      min: 51,
      max: 60,
      emoji: "👑",
      title: "Lenda do Espectro Cotidiano",
      subtitle: "Presença muito elevada de traços — Modo Monotrópico Lendário",
      characters: [
        { name: "Spock", origin: "Star Trek" },
        { name: "Sheldon Cooper", origin: "Big Bang Theory" },
        { name: "Laios Touden", origin: "Dungeon Meshi" }
      ],
      fictionDesc:
        "Lógica afiada, radar sensorial calibrado no máximo, fidelidade inabalável às próprias rotinas e um hiperfoco capaz de mover montanhas (ou catalogar cada criatura de uma masmorra inteira). Ícone do modo monotrópico.",
      funny:
        "Parabéns, você desbloqueou praticamente todas as conquistas do pacote premium da neurodivergência cotidiana: ouvido que capta transformador a três quarteirões, alergia espiritual a “surpresa, mudamos os planos!” e um banco de dados mental digno de enciclopédia. Por favor, coloque seu fone confortável e beba água.",
      psych:
        "Sua pontuação foi muito elevada em múltiplos domínios ligados ao Transtorno do Espectro Autista (comunicação, sensorialidade, rotinas, hiperfoco e camuflagem). Lembre-se: apenas profissionais habilitados podem fechar um diagnóstico clínico — mas levar esses padrões para uma avaliação neuropsicológica pode ser um passo muito acolhedor e libertador."
    }
  ];

  // Estado
  let currentIndex = 0;
  let answers = new Array(QUESTIONS.length).fill(null);
  let lastResult = null;

  // Elementos
  const screenIntro = document.getElementById("screen-intro");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenResult = document.getElementById("screen-result");

  const btnHome = document.getElementById("btn-home");
  const btnStart = document.getElementById("btn-start");
  const btnPrev = document.getElementById("btn-prev");
  const btnRestart = document.getElementById("btn-restart");
  const btnCopy = document.getElementById("btn-copy");
  const btnDownload = document.getElementById("btn-download");
  const btnInfo = document.getElementById("btn-info");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const btnTheme = document.getElementById("btn-theme");

  const infoModal = document.getElementById("info-modal");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  const questionCounter = document.getElementById("question-counter");
  const questionTag = document.getElementById("question-tag");
  const progressBar = document.getElementById("progress-bar");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const questionHint = document.getElementById("question-hint");
  const optionsGrid = document.getElementById("options-grid");

  const resultScorePill = document.getElementById("result-score-pill");
  const resultEmoji = document.getElementById("result-emoji");
  const resultTitle = document.getElementById("result-title");
  const resultSubtitle = document.getElementById("result-subtitle");
  const resultFunny = document.getElementById("result-funny");
  const fictionChars = document.getElementById("fiction-chars");
  const fictionDesc = document.getElementById("fiction-desc");
  const superpowerTitle = document.getElementById("superpower-title");
  const superpowerDesc = document.getElementById("superpower-desc");
  const radarContainer = document.getElementById("radar-container");
  const axesBreakdown = document.getElementById("axes-breakdown");
  const resultPsychNote = document.getElementById("result-psych-note");
  const copyFeedback = document.getElementById("copy-feedback");

  // Tema claro / escuro
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      themeIcon.textContent = "☀️";
      themeLabel.textContent = "Modo claro";
    } else {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "Modo calmo";
    }
    try {
      localStorage.setItem("radar-theme", theme);
    } catch (_) {}
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("radar-theme");
    } catch (_) {}
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }
  }

  btnTheme.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
    if (lastResult && !screenResult.hidden) {
      renderRadarSVG(lastResult.axisPercentages);
    }
  });

  // Navegação entre telas
  function showScreen(target) {
    [screenIntro, screenQuiz, screenResult].forEach((s) => {
      const isTarget = s === target;
      s.hidden = !isTarget;
      s.classList.toggle("active", isTarget);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startQuiz() {
    currentIndex = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    lastResult = null;
    copyFeedback.textContent = "";
    showScreen(screenQuiz);
    renderQuestion();
  }

  function renderQuestion() {
    const q = QUESTIONS[currentIndex];
    const num = currentIndex + 1;
    const total = QUESTIONS.length;

    questionCounter.textContent = `Pergunta ${num} de ${total}`;
    questionTag.textContent = q.tag;
    progressBar.setAttribute("aria-valuenow", String(num));
    progressFill.style.width = `${(num / total) * 100}%`;

    questionText.textContent = q.text;
    questionHint.textContent = q.hint;

    btnPrev.disabled = currentIndex === 0;

    optionsGrid.innerHTML = "";
    OPTIONS.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (answers[currentIndex] === opt.value) {
        btn.classList.add("selected");
      }
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(answers[currentIndex] === opt.value));

      btn.innerHTML = `
        <span class="option-key" aria-hidden="true">${idx + 1}</span>
        <span class="option-content">
          <span>${opt.label}</span>
          <span class="option-sub">${opt.sub}</span>
        </span>
      `;

      btn.addEventListener("click", () => selectOption(opt.value));
      optionsGrid.appendChild(btn);
    });
  }

  function selectOption(value) {
    answers[currentIndex] = value;

    const buttons = optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      const isSelected = OPTIONS[idx].value === value;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });

    window.setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        computeAndShowResult();
      }
    }, 170);
  }

  function computeAndShowResult() {
    const axisScores = {};
    const axisMax = {};
    AXIS_ORDER.forEach((id) => {
      axisScores[id] = 0;
      axisMax[id] = 0;
    });

    let totalScore = 0;
    QUESTIONS.forEach((q, idx) => {
      const val = answers[idx] ?? 0;
      axisScores[q.axis] += val;
      axisMax[q.axis] += 3;
      totalScore += val;
    });

    const axisPercentages = {};
    AXIS_ORDER.forEach((id) => {
      axisPercentages[id] = Math.round((axisScores[id] / axisMax[id]) * 100);
    });

    const tier = TIERS.find((t) => totalScore >= t.min && totalScore <= t.max) || TIERS[0];

    // Encontrar eixo dominante
    let topAxisId = AXIS_ORDER[0];
    AXIS_ORDER.forEach((id) => {
      if (axisPercentages[id] > axisPercentages[topAxisId]) {
        topAxisId = id;
      }
    });
    const topAxis = AXES[topAxisId];
    const allZero = totalScore === 0;

    lastResult = {
      totalScore,
      maxScore: QUESTIONS.length * 3,
      tier,
      axisScores,
      axisPercentages,
      topAxis,
      allZero
    };

    // Preencher tela de resultado
    resultScorePill.textContent = `${totalScore} / ${lastResult.maxScore} pts`;
    resultEmoji.textContent = tier.emoji;
    resultTitle.textContent = tier.title;
    resultSubtitle.textContent = tier.subtitle;
    resultFunny.textContent = tier.funny;
    resultPsychNote.textContent = tier.psych;

    fictionChars.innerHTML = tier.characters
      .map(
        (c) =>
          `<span class="char-pill">✨ ${c.name} <span class="char-origin">(${c.origin})</span></span>`
      )
      .join("");
    fictionDesc.textContent = tier.fictionDesc;

    if (allZero) {
      superpowerTitle.textContent = "🧘 Zen Absoluto (0% de atrito com o universo)";
      superpowerDesc.textContent =
        "Nenhum dos 5 eixos disparou o alarme. Se você não clicou em 'Nada a ver' só pra testar o limite do site, parabéns pela serenidade olímpica!";
    } else {
      superpowerTitle.textContent = `${topAxis.emoji} ${topAxis.badgeTitle} (${axisPercentages[topAxisId]}%)`;
      superpowerDesc.textContent = topAxis.badgeDesc;
    }

    renderRadarSVG(axisPercentages);
    renderBreakdown(axisPercentages);
    showScreen(screenResult);
  }

  function renderRadarSVG(percentages) {
    const size = 340;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 110;
    const levels = [0.25, 0.5, 0.75, 1];
    const count = AXIS_ORDER.length;

    const getPoint = (index, ratio) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio
      };
    };

    const gridPolygons = levels
      .map((lvl) => {
        const pts = AXIS_ORDER.map((_, i) => {
          const p = getPoint(i, lvl);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        }).join(" ");
        return `<polygon points="${pts}" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="1.2" />`;
      })
      .join("");

    const spokes = AXIS_ORDER.map((_, i) => {
      const p = getPoint(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.14" stroke-width="1.2" />`;
    }).join("");

    const dataPoints = AXIS_ORDER.map((id, i) => {
      const ratio = Math.max(0.08, percentages[id] / 100);
      return getPoint(i, ratio);
    });

    const dataPolygon = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    const dots = dataPoints
      .map(
        (p) =>
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="var(--primary)" stroke="var(--bg-elevated)" stroke-width="2.5" />`
      )
      .join("");

    const labels = AXIS_ORDER.map((id, i) => {
      const p = getPoint(i, 1.27);
      const axis = AXES[id];
      const anchor = Math.abs(p.x - cx) < 12 ? "middle" : p.x > cx ? "start" : "end";
      return `
        <text x="${p.x.toFixed(1)}" y="${(p.y - 3).toFixed(1)}" text-anchor="${anchor}" fill="var(--text)" font-size="12.5" font-weight="700" font-family="var(--font-sans)">
          ${axis.emoji} ${axis.label}
        </text>
        <text x="${p.x.toFixed(1)}" y="${(p.y + 13).toFixed(1)}" text-anchor="${anchor}" fill="var(--primary)" font-size="11.5" font-weight="800" font-family="var(--font-sans)">
          ${percentages[id]}%
        </text>
      `;
    }).join("");

    radarContainer.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Gráfico radar das 5 dimensões do perfil">
        <defs>
          <linearGradient id="radarFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.42" />
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.32" />
          </linearGradient>
        </defs>
        ${gridPolygons}
        ${spokes}
        <polygon points="${dataPolygon}" fill="url(#radarFillGrad)" stroke="var(--primary)" stroke-width="2.6" stroke-linejoin="round" />
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function renderBreakdown(percentages) {
    axesBreakdown.innerHTML = "";
    AXIS_ORDER.forEach((id) => {
      const axis = AXES[id];
      const pct = percentages[id];
      const item = document.createElement("div");
      item.className = "axis-row";
      item.innerHTML = `
        <div class="axis-row-top">
          <span class="axis-row-name">${axis.emoji} ${axis.fullName}</span>
          <span class="axis-row-pct">${pct}%</span>
        </div>
        <div class="axis-bar-track">
          <div class="axis-bar-fill" style="width: ${pct}%"></div>
        </div>
        <p class="axis-row-desc">${axis.shortDesc}</p>
      `;
      axesBreakdown.appendChild(item);
    });
  }

  function buildShareText() {
    if (!lastResult) return "";
    const { tier, totalScore, maxScore, axisPercentages, topAxis, allZero } = lastResult;
    const url = window.location.href.split("#")[0].split("?")[0];
    const charNames = tier.characters.map((c) => c.name).join(", ");
    const lines = [
      `📡 Fiz o Radar Neurodivergente e deu: ${tier.emoji} ${tier.title} (${totalScore}/${maxScore} pts)!`,
      `🎬 Match na ficção: ${charNames}`,
      allZero
        ? `🏆 Destaque: Zen Absoluto`
        : `🏆 Destaque: ${topAxis.emoji} ${topAxis.badgeTitle}`,
      "",
      ...AXIS_ORDER.map((id) => `${AXES[id].emoji} ${AXES[id].label}: ${axisPercentages[id]}%`),
      "",
      `Faz o seu também (não é diagnóstico, é autoconhecimento + boas risadas):`,
      url
    ];
    return lines.join("\n");
  }

  async function copyResultText() {
    const text = buildShareText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyFeedback.textContent = "✅ Resultado copiado! Agora é só colar no grupo.";
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyFeedback.textContent = "✅ Resultado copiado! Agora é só colar no grupo.";
    }
  }

  // Gera um card PNG bonito (1080x1350) para compartilhar nos Stories / WhatsApp
  function downloadResultCard() {
    if (!lastResult) return;
    const { tier, totalScore, maxScore, axisPercentages, topAxis, allZero } = lastResult;

    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    // Fundo
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
    bgGrad.addColorStop(0, "#121526");
    bgGrad.addColorStop(1, "#1b1f38");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Glow decorativo
    const g1 = ctx.createRadialGradient(180, 180, 10, 180, 180, 420);
    g1.addColorStop(0, "rgba(129, 140, 248, 0.28)");
    g1.addColorStop(1, "rgba(129, 140, 248, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 1080, 1350);

    const g2 = ctx.createRadialGradient(900, 1100, 10, 900, 1100, 440);
    g2.addColorStop(0, "rgba(45, 212, 191, 0.22)");
    g2.addColorStop(1, "rgba(45, 212, 191, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 1080, 1350);

    // Cabeçalho
    ctx.fillStyle = "#9da4c0";
    ctx.font = "700 28px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("📡 RADAR NEURODIVERGENTE", 540, 86);

    // Emoji + Título
    ctx.font = "700 84px sans-serif";
    ctx.fillText(tier.emoji, 540, 190);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 54px 'Space Grotesk', sans-serif";
    ctx.fillText(tier.title, 540, 268);

    ctx.fillStyle = "#818cf8";
    ctx.font = "700 30px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${totalScore} / ${maxScore} pontos no radar`, 540, 322);

    // Destaque + Match na Ficção
    const charListText = tier.characters.map((c) => c.name).join(" • ");
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    roundRect(ctx, 90, 352, 900, 148, 24);
    ctx.fill();
    ctx.fillStyle = "#2dd4bf";
    ctx.font = "700 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("🎬 MATCH NA FICÇÃO", 540, 388);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(charListText, 540, 424);
    ctx.fillStyle = "#c7ccff";
    ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(
      allZero ? "🏆 Zen Absoluto" : `🏆 ${topAxis.emoji} ${topAxis.badgeTitle}`,
      540,
      472
    );

    // Radar Chart no centro
    const cx = 540;
    const cy = 810;
    const maxR = 225;
    const count = AXIS_ORDER.length;

    const getPt = (idx, ratio) => {
      const a = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return { x: cx + Math.cos(a) * maxR * ratio, y: cy + Math.sin(a) * maxR * ratio };
    };

    [0.25, 0.5, 0.75, 1].forEach((lvl) => {
      ctx.beginPath();
      AXIS_ORDER.forEach((_, i) => {
        const p = getPt(i, lvl);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    AXIS_ORDER.forEach((_, i) => {
      const p = getPt(i, 1);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Polígono de dados
    ctx.beginPath();
    AXIS_ORDER.forEach((id, i) => {
      const p = getPt(i, Math.max(0.08, axisPercentages[id] / 100));
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    const polyGrad = ctx.createLinearGradient(cx - maxR, cy - maxR, cx + maxR, cy + maxR);
    polyGrad.addColorStop(0, "rgba(129, 140, 248, 0.52)");
    polyGrad.addColorStop(1, "rgba(45, 212, 191, 0.42)");
    ctx.fillStyle = polyGrad;
    ctx.fill();
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Pontos e rótulos
    AXIS_ORDER.forEach((id, i) => {
      const dp = getPt(i, Math.max(0.08, axisPercentages[id] / 100));
      ctx.beginPath();
      ctx.arc(dp.x, dp.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = "#818cf8";
      ctx.fill();
      ctx.strokeStyle = "#171a27";
      ctx.lineWidth = 4;
      ctx.stroke();

      const lp = getPt(i, 1.24);
      ctx.textAlign = Math.abs(lp.x - cx) < 20 ? "center" : lp.x > cx ? "left" : "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 28px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`${AXES[id].emoji} ${AXES[id].label}`, lp.x, lp.y - 4);
      ctx.fillStyle = "#2dd4bf";
      ctx.font = "800 26px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(`${axisPercentages[id]}%`, lp.x, lp.y + 30);
    });

    // Rodapé do card
    ctx.textAlign = "center";
    ctx.fillStyle = "#9da4c0";
    ctx.font = "500 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Teste educativo e bem-humorado • Não substitui diagnóstico clínico", 540, 1240);
    ctx.fillStyle = "#818cf8";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(window.location.host || "radar-neurodivergente", 540, 1282);

    const link = document.createElement("a");
    link.download = "meu-radar-neurodivergente.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    copyFeedback.textContent = "🖼️ Card salvo! Pronto pra postar nos Stories ou mandar no grupo.";
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Eventos
  btnStart.addEventListener("click", startQuiz);
  btnRestart.addEventListener("click", startQuiz);
  btnHome.addEventListener("click", () => showScreen(screenIntro));

  btnPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  });

  btnCopy.addEventListener("click", copyResultText);
  btnDownload.addEventListener("click", downloadResultCard);

  btnInfo.addEventListener("click", () => {
    infoModal.hidden = false;
  });

  btnCloseModal.addEventListener("click", () => {
    infoModal.hidden = true;
  });

  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) {
      infoModal.hidden = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !infoModal.hidden) {
      infoModal.hidden = true;
      return;
    }
    if (screenQuiz.hidden || !infoModal.hidden) return;

    if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (OPTIONS[idx]) {
        selectOption(OPTIONS[idx].value);
      }
    } else if (e.key === "Backspace" && currentIndex > 0) {
      e.preventDefault();
      currentIndex -= 1;
      renderQuestion();
    }
  });

  initTheme();
})();
