const VIDEOS = [
  {
    img: "https://img.youtube.com/vi/aJ-HZuLcKeA/sddefault.jpg",
    title: "Growcast #00 - Conheça a Growdev",
    link: "https://www.youtube.com/embed/aJ-HZuLcKeA",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/7OWT3lfHYvE/sddefault.jpg",
    title: "Growcast #01 - As profissões do futuro",
    link: "https://www.youtube.com/embed/7OWT3lfHYvE",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/ci1eQGPK89o/sddefault.jpg",
    title: "Growcast #02 - Como seguir a carreira internacional?",
    link: "https://www.youtube.com/embed/ci1eQGPK89o",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/WM7pGG7OicQ/sddefault.jpg",
    title: "Growcast #03 - Superando os desafios da carreira de Dev!",
    link: "https://www.youtube.com/embed/WM7pGG7OicQ",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/2c8VOBZ160Y/sddefault.jpg",
    title: "Growcast #04 - Agile Master: tudo sobre a profissão!",
    link: "https://www.youtube.com/embed/2c8VOBZ160Y",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/mxnEm03cYPc/sddefault.jpg",
    title:
      "Growcast #5 - Como iniciar na carreira em Desenvolvimento de Softwares?",
    link: "https://www.youtube.com/embed/mxnEm03cYPc",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/m7DyR07KrOE/sddefault.jpg",
    title: "Growcast #06 - Mulheres e inclusão na tecnologia",
    link: "https://www.youtube.com/embed/m7DyR07KrOE",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/vW8G9KPwRL0/sddefault.jpg",
    title: "Growcast #07 - Desenvolvendo profissionais na área de TI",
    link: "https://www.youtube.com/embed/vW8G9KPwRL0",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/_Ut2KqAqPyk/sddefault.jpg",
    title:
      "Growcast #8 - A solução que está transformando o mercado de TI no Brasil",
    link: "https://www.youtube.com/embed/_Ut2KqAqPyk",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/dfDgs0Ive2Q/sddefault.jpg",
    title:
      "Growcast #9 - Acompanhe com quem realmente entende, tudo sobre o mercado de trabalho no mundo da TI",
    link: "https://www.youtube.com/embed/dfDgs0Ive2Q",
    category: "growcast",
  },
  {
    img: "https://img.youtube.com/vi/WKbLXuP9S-c/sddefault.jpg",
    title: "Webinar - Recriando a interface do Linkedin com Flutter",
    link: "https://www.youtube.com/embed/WKbLXuP9S-c",
    category: "webinar",
  },
  {
    img: "https://img.youtube.com/vi/dJ6y1zMjVXU/sddefault.jpg",
    title: "Webinar - Recriando a interface do Instagram com Flutter",
    link: "https://www.youtube.com/embed/dJ6y1zMjVXU",
    category: "webinar",
  },
  {
    img: "https://img.youtube.com/vi/8rdJsqUjsGg/sddefault.jpg",
    title: "Webinar - Recriando a interface do iFood com Flutter",
    link: "https://www.youtube.com/embed/8rdJsqUjsGg",
    category: "webinar",
  },
  {
    img: "https://img.youtube.com/vi/C4p_7qBsECw/sddefault.jpg",
    title: "Webinar - Recriando a interface do PicPay com Flutter",
    link: "https://www.youtube.com/embed/C4p_7qBsECw",
    category: "webinar",
  },
  {
    img: "https://img.youtube.com/vi/L1pKoMC6hWk/sddefault.jpg",
    title: "Webinar - Recriando o layout do WhatsApp com Flutter",
    link: "https://www.youtube.com/embed/L1pKoMC6hWk",
    category: "webinar",
  },
  {
    img: "https://img.youtube.com/vi/FiZMowbaiJA/sddefault.jpg",
    title: "Live #5 Jornada UX/UI: O UX/UI Design é para todos?",
    link: "https://www.youtube.com/embed/FiZMowbaiJA",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/cwqDu0ZzbYE/sddefault.jpg",
    title:
      "Live #4 Jornada UX/UI: Como migrar para o UX/UI Design: a trajetória de uma designer - Growdev",
    link: "https://www.youtube.com/embed/cwqDu0ZzbYE",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/ZMZjQ9aRuIY/sddefault.jpg",
    title:
      "Live #3 Jornada UX/UI: As oportunidades de estudar um programa de formação pagando após formado",
    link: "https://www.youtube.com/embed/ZMZjQ9aRuIY",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/8sd3wuKTZMA/sddefault.jpg",
    title:
      "Live #2 Jornada UX/UI: O profissional de UX/UI Design no mercado digital - Growdev",
    link: "https://www.youtube.com/embed/8sd3wuKTZMA",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/-26aqPtgoEY/sddefault.jpg",
    title:
      "Live #1 Jornada UX/UI: O papel do UX/UI Designer no desenvolvimento de um produto digital - Growdev",
    link: "https://www.youtube.com/embed/-26aqPtgoEY",
    category: "ux-ui",
  },
  {
    img: "https://img.youtube.com/vi/QsuhYgsSYQo/sddefault.jpg",
    title: "Célula de talentos - Uma solução Growdev",
    link: "https://www.youtube.com/embed/QsuhYgsSYQo",
    category: "geral",
  },
  {
    img: "https://img.youtube.com/vi/ouDn8z3PSqs/sddefault.jpg",
    title: "Como é o dia a dia de um dev? Live Growdev com Marcelo Eltz",
    link: "https://www.youtube.com/embed/ouDn8z3PSqs",
    category: "geral",
  },
  {
    img: "https://img.youtube.com/vi/cQDQNX6NXYo/sddefault.jpg",
    title:
      "Onde trabalhar com qualidade de software? Conheça a Testing Company, empresa parceira da Growdev",
    link: "https://www.youtube.com/embed/cQDQNX6NXYo",
    category: "geral",
  },
  {
    img: "https://img.youtube.com/vi/nKGbolkirBM/sddefault.jpg",
    title: "WEBINAR ANALISTA DE DADOS - com Paulo Marcon da Arezzo&Co",
    link: "https://www.youtube.com/embed/nKGbolkirBM",
    category: "geral",
  },
  {
    img: "https://img.youtube.com/vi/6sZPsqNjeek/sddefault.jpg",
    title: "Tecnologia trazendo soluções para a Arezzo & CO | Ricardo Pinho",
    link: "https://www.youtube.com/embed/6sZPsqNjeek",
    category: "geral",
  },
];

let controladorModalReproducao = null;

/* Só permite focar elementos conectados, visíveis e fora de regiões inertes. */
function elementoPodeReceberFoco(elemento) {
  return (
    elemento instanceof HTMLElement &&
    elemento.isConnected &&
    !elemento.disabled &&
    !elemento.closest('[inert], [aria-hidden="true"]') &&
    elemento.getClientRects().length > 0 &&
    getComputedStyle(elemento).visibility !== "hidden"
  );
}

/* Confirma se o navegador realmente moveu o foco para o elemento solicitado. */
function focarElemento(elemento) {
  if (!elementoPodeReceberFoco(elemento)) {
    return false;
  }

  elemento.focus({ preventScroll: true });
  return document.activeElement === elemento;
}

/* Cria um iframe acessível a partir dos dados do vídeo selecionado. */
function criarIframeVideo(video) {
  const iframe = document.createElement("iframe");
  iframe.src = video.link;
  iframe.title = video.title;
  iframe.allow =
    "accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";

  return iframe;
}

/* Abre o único modal e guarda uma alternativa caso o controle de origem suma. */
function abrirModalVideo(video, elementoOrigem) {
  const controlador = controladorModalReproducao;

  if (
    !controlador ||
    controlador.estado !== "fechado" ||
    !VIDEOS.includes(video) ||
    !(elementoOrigem instanceof HTMLElement)
  ) {
    return;
  }

  const cartaoOrigem = elementoOrigem.closest(".cartao-video");
  controlador.elementoOrigem = elementoOrigem;
  controlador.miniaturaOrigem = cartaoOrigem?.querySelector(
    ".botao-miniatura-video",
  ) || null;
  controlador.estado = "abrindo";

  controlador.titulo.textContent = video.title;
  controlador.areaPlayer.replaceChildren(criarIframeVideo(video));
  controlador.instancia.show(elementoOrigem);
}

/* Prepara uma única instância Bootstrap e seus eventos de foco e encerramento. */
function inicializarModalReproducao() {
  if (controladorModalReproducao || !window.bootstrap?.Modal) {
    return;
  }

  const elementoModal = document.getElementById("modal-reproducao-video");
  const titulo = document.getElementById("titulo-modal-video");
  const areaPlayer = document.getElementById("area-player-video");
  const botaoFechar = elementoModal?.querySelector(".botao-fechar-modal");

  if (!elementoModal || !titulo || !areaPlayer || !botaoFechar) {
    return;
  }

  const controlador = {
    titulo,
    areaPlayer,
    botaoFechar,
    tituloPadrao: titulo.textContent.trim(),
    instancia: window.bootstrap.Modal.getOrCreateInstance(elementoModal, {
      backdrop: "static",
      keyboard: true,
      focus: true,
    }),
    estado: "fechado",
    elementoOrigem: null,
    miniaturaOrigem: null,
  };

  controladorModalReproducao = controlador;

  elementoModal.addEventListener("shown.bs.modal", () => {
    controlador.estado = "aberto";
    controlador.botaoFechar.focus();
  });

  elementoModal.addEventListener("hide.bs.modal", () => {
    controlador.estado = "fechando";
    const iframe = controlador.areaPlayer.querySelector("iframe");

    if (iframe) {
      iframe.src = "about:blank";
    }
  });

  elementoModal.addEventListener("hidden.bs.modal", () => {
    controlador.areaPlayer.replaceChildren();
    controlador.titulo.textContent = controlador.tituloPadrao;

    const elementoOrigem = controlador.elementoOrigem;
    const miniaturaOrigem = controlador.miniaturaOrigem;

    controlador.estado = "fechado";
    controlador.elementoOrigem = null;
    controlador.miniaturaOrigem = null;

    if (!focarElemento(elementoOrigem)) {
      focarElemento(miniaturaOrigem);
    }
  });

  const botaoBanner = document.getElementById("botao-assistir-banner");
  const identificadorVideoBanner = "7OWT3lfHYvE";
  const videoBanner = VIDEOS.find((video) => {
    const caminhoVideo = new URL(video.link, document.baseURI).pathname;
    return caminhoVideo.endsWith(`/${identificadorVideoBanner}`);
  });

  if (botaoBanner && videoBanner) {
    botaoBanner.addEventListener("click", () => {
      abrirModalVideo(videoBanner, botaoBanner);
    });
  }
}

/* Atualiza a classe visual e o estado acessível do painel de detalhes. */
function atualizarDetalhesVideo(cartaoVideo) {
  const botaoMiniatura = cartaoVideo.querySelector(".botao-miniatura-video");
  const painelDetalhes = cartaoVideo.querySelector(".detalhes-cartao-video");
  const deveExibirDetalhes =
    cartaoVideo.classList.contains("cartao-video--hover") ||
    cartaoVideo.classList.contains("cartao-video--foco") ||
    cartaoVideo.classList.contains("cartao-video--aberto");

  if (deveExibirDetalhes) {
    cartaoVideo.classList.remove("cartao-video--fechando");
  }

  cartaoVideo.classList.toggle(
    "cartao-video--detalhes-visiveis",
    deveExibirDetalhes,
  );
  botaoMiniatura.setAttribute("aria-expanded", String(deveExibirDetalhes));
  painelDetalhes.setAttribute("aria-hidden", String(!deveExibirDetalhes));
  painelDetalhes.inert = !deveExibirDetalhes;
}

/* Mantém o card sobre os vizinhos apenas durante o retorno animado do mouse. */
function iniciarRetornoEmpilhamentoVideo(cartaoVideo) {
  const podeAnimarRetorno = window.matchMedia(
    "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  ).matches;

  if (podeAnimarRetorno) {
    cartaoVideo.classList.add("cartao-video--fechando");
  }
}

/* Cria o card inteiro usando elementos do DOM, sem montar HTML como texto. */
function criarCartaoVideo(video, indiceVideo, ultimaLinha, linhaIncompleta) {
  const artigoVideo = document.createElement("article");
  artigoVideo.classList.add("col");

  const cartaoVideo = document.createElement("div");
  cartaoVideo.classList.add("cartao-video");
  if (ultimaLinha) {
    cartaoVideo.classList.add("cartao-video--ultima-linha");
  }
  if (linhaIncompleta) {
    cartaoVideo.classList.add("cartao-video--linha-incompleta");
  }

  const idPainel = `detalhes-video-${video.category}-${indiceVideo + 1}`;
  const botaoMiniatura = document.createElement("button");
  botaoMiniatura.classList.add("botao-miniatura-video");
  botaoMiniatura.type = "button";
  botaoMiniatura.setAttribute(
    "aria-label",
    `Mostrar ou ocultar detalhes do vídeo: ${video.title}`,
  );
  botaoMiniatura.setAttribute("aria-expanded", "false");
  botaoMiniatura.setAttribute("aria-controls", idPainel);

  const proporcaoMiniatura = document.createElement("span");
  proporcaoMiniatura.classList.add("ratio", "ratio-16x9", "d-block");

  const imagemVideo = document.createElement("img");
  imagemVideo.classList.add("img-fluid", "object-fit-cover");
  imagemVideo.src = video.img;
  imagemVideo.alt = "";
  imagemVideo.loading = "lazy";

  proporcaoMiniatura.appendChild(imagemVideo);
  botaoMiniatura.appendChild(proporcaoMiniatura);

  const painelDetalhes = document.createElement("div");
  painelDetalhes.classList.add("detalhes-cartao-video");
  painelDetalhes.id = idPainel;
  painelDetalhes.setAttribute("aria-hidden", "true");
  painelDetalhes.inert = true;

  const conteudoDetalhes = document.createElement("div");
  conteudoDetalhes.classList.add("conteudo-detalhes-video");

  const botaoReproducao = document.createElement("button");
  botaoReproducao.classList.add("botao-reproducao-video");
  botaoReproducao.type = "button";
  botaoReproducao.setAttribute(
    "aria-label",
    `Reproduzir vídeo: ${video.title}`,
  );
  botaoReproducao.addEventListener("click", () => {
    abrirModalVideo(video, botaoReproducao);
  });

  const iconeReproducao = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg",
  );
  iconeReproducao.setAttribute("viewBox", "0 0 16 16");
  iconeReproducao.setAttribute("aria-hidden", "true");
  iconeReproducao.setAttribute("focusable", "false");

  const formaReproducao = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path",
  );
  formaReproducao.setAttribute("d", "M4 2.5v11l9-5.5-9-5.5z");
  formaReproducao.setAttribute("fill", "currentColor");
  iconeReproducao.appendChild(formaReproducao);

  const tituloVideo = document.createElement("span");
  tituloVideo.classList.add("titulo-cartao-video");
  tituloVideo.textContent = video.title;

  botaoReproducao.appendChild(iconeReproducao);
  botaoReproducao.appendChild(tituloVideo);
  conteudoDetalhes.appendChild(botaoReproducao);
  painelDetalhes.appendChild(conteudoDetalhes);

  cartaoVideo.appendChild(botaoMiniatura);
  cartaoVideo.appendChild(painelDetalhes);
  artigoVideo.appendChild(cartaoVideo);

  // Guarda a origem do pointerdown até o click correspondente.
  let toquePendente = false;

  botaoMiniatura.addEventListener("pointerdown", (evento) => {
    toquePendente = evento.pointerType === "touch";

    if (evento.pointerType === "touch") {
      cartaoVideo.classList.remove(
        "cartao-video--hover",
        "cartao-video--foco",
        "cartao-video--fechando",
      );
      cartaoVideo.classList.add("cartao-video--toque");
      atualizarDetalhesVideo(cartaoVideo);
    } else if (evento.pointerType === "mouse") {
      if (cartaoVideo.classList.contains("cartao-video--toque")) {
        cartaoVideo.classList.remove(
          "cartao-video--toque",
          "cartao-video--aberto",
        );
        atualizarDetalhesVideo(cartaoVideo);
      }
    }
  });

  botaoMiniatura.addEventListener("pointercancel", () => {
    toquePendente = false;
  });

  botaoMiniatura.addEventListener("click", (evento) => {
    const toqueDaAtivacao = toquePendente;
    toquePendente = false;

    const cliqueDeTeclado = evento.detail === 0 && evento.pointerType !== "touch";
    const cliqueDeToque =
      !cliqueDeTeclado &&
      (evento.pointerType === "touch" || toqueDaAtivacao);

    if (
      (evento.pointerType === "mouse" && !toqueDaAtivacao && !cliqueDeTeclado) ||
      (!cliqueDeTeclado && !cliqueDeToque)
    ) {
      return;
    }

    const detalhesEstaoVisiveis = cartaoVideo.classList.contains(
      "cartao-video--detalhes-visiveis",
    );
    const detalhesEstaoAbertos = cartaoVideo.classList.contains(
      "cartao-video--aberto",
    );
    const estavaEmHover = cartaoVideo.classList.contains("cartao-video--hover");

    if (cliqueDeToque) {
      cartaoVideo.classList.add("cartao-video--toque");
      cartaoVideo.classList.remove("cartao-video--hover", "cartao-video--foco");
      atualizarDetalhesVideo(cartaoVideo);
    } else if (cliqueDeTeclado) {
      cartaoVideo.classList.remove(
        "cartao-video--toque",
        "cartao-video--hover",
        "cartao-video--foco",
      );
    }

    cartaoVideo.classList.toggle(
      "cartao-video--aberto",
      cliqueDeToque ? !detalhesEstaoAbertos : !detalhesEstaoVisiveis,
    );
    if (
      cliqueDeTeclado &&
      estavaEmHover &&
      !cartaoVideo.classList.contains("cartao-video--aberto")
    ) {
      iniciarRetornoEmpilhamentoVideo(cartaoVideo);
    }
    atualizarDetalhesVideo(cartaoVideo);
  });

  // Retira a camada temporária quando termina o retorno da miniatura.
  botaoMiniatura.addEventListener("transitionend", (evento) => {
    if (
      evento.propertyName === "transform" &&
      !cartaoVideo.classList.contains("cartao-video--detalhes-visiveis")
    ) {
      cartaoVideo.classList.remove("cartao-video--fechando");
    }
  });

  cartaoVideo.addEventListener("pointerenter", (evento) => {
    if (evento.pointerType === "mouse") {
      if (cartaoVideo.classList.contains("cartao-video--toque")) {
        cartaoVideo.classList.remove(
          "cartao-video--toque",
          "cartao-video--aberto",
        );
      }
      cartaoVideo.classList.remove("cartao-video--fechando");
      cartaoVideo.classList.add("cartao-video--hover");
      atualizarDetalhesVideo(cartaoVideo);
    }
  });

  cartaoVideo.addEventListener("pointerleave", (evento) => {
    if (evento.pointerType === "mouse") {
      cartaoVideo.classList.remove("cartao-video--hover");
      if (
        !cartaoVideo.classList.contains("cartao-video--foco") &&
        !cartaoVideo.classList.contains("cartao-video--aberto") &&
        !cartaoVideo.classList.contains("cartao-video--toque")
      ) {
        iniciarRetornoEmpilhamentoVideo(cartaoVideo);
      }
      atualizarDetalhesVideo(cartaoVideo);
    }
  });

  cartaoVideo.addEventListener("focusin", (evento) => {
    if (evento.target.matches(":focus-visible")) {
      cartaoVideo.classList.remove("cartao-video--toque");
      cartaoVideo.classList.add("cartao-video--foco");
      atualizarDetalhesVideo(cartaoVideo);
    }
  });

  cartaoVideo.addEventListener("focusout", (evento) => {
    if (!cartaoVideo.contains(evento.relatedTarget)) {
      cartaoVideo.classList.remove("cartao-video--foco");
      if (!cartaoVideo.classList.contains("cartao-video--toque")) {
        cartaoVideo.classList.remove("cartao-video--aberto");
      }
      atualizarDetalhesVideo(cartaoVideo);
    }
  });

  return artigoVideo;
}

/* Insere cada vídeo no contêiner que informa sua categoria. */
function renderizarVideos() {
  const contentoresCategoria = document.querySelectorAll(
    ".pagina-home [data-categoria]",
  );

  contentoresCategoria.forEach((contentorCategoria) => {
    const categoriaAtual = contentorCategoria.dataset.categoria;
    const videosDaCategoria = VIDEOS.filter(
      (video) => video.category === categoriaAtual,
    );
    const indiceInicioUltimaLinha =
      Math.floor((videosDaCategoria.length - 1) / 4) * 4;
    const ultimaLinhaIncompleta = videosDaCategoria.length % 4 !== 0;

    videosDaCategoria.forEach((video, indiceVideo) => {
      const ultimaLinha = indiceVideo >= indiceInicioUltimaLinha;
      const linhaIncompleta = ultimaLinha && ultimaLinhaIncompleta;

      contentorCategoria.appendChild(
        criarCartaoVideo(video, indiceVideo, ultimaLinha, linhaIncompleta),
      );
    });
  });
}

/* Na index.html não existem contêineres do catálogo, então nada é inserido. */
renderizarVideos();
inicializarModalReproducao();
