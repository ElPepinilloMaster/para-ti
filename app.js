/**
 * ============================================================================
 * LÓGICA PRINCIPAL — “Un pequeño lugar para ti ♡”
 * Navegación de 5 etapas, guardado en localStorage, música opcional y 5 juegos.
 * ============================================================================
 */
(function () {
  const CFG = window.APP_CONFIG;
  const STORAGE_KEY = "un_pequeno_lugar_para_ti_v1";

  const defaultState = {
    stage: 1,
    revealedMessages: [],
    completedGames: [],
    activeGame: 1,
    quizIndex: 0,
    quizAnswers: {},
    letterOpen: false
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch (e) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Si localStorage no está disponible, continúa funcionando en memoria.
    }
  }

  /* ==========================================================================
     PARTÍCULAS DE FONDO (CORAZONES, ESTRELLAS Y FLORES DISCRETAS)
     ========================================================================== */
  function initAmbientParticles() {
    const layer = document.getElementById("ambient-layer");
    const symbols = ["♡", "✦", "🌸", "✿", "·", "♡", "✨"];
    for (let i = 0; i < 16; i++) {
      const el = document.createElement("span");
      el.className = "ambient-particle";
      el.textContent = symbols[i % symbols.length];
      el.style.left = Math.random() * 96 + "vw";
      el.style.fontSize = (0.85 + Math.random() * 0.7) + "rem";
      el.style.color = i % 2 === 0 ? "#db5b89" : "#a78bfa";
      el.style.animationDuration = (11 + Math.random() * 9) + "s";
      el.style.animationDelay = (Math.random() * 8) + "s";
      layer.appendChild(el);
    }
  }

  /* ==========================================================================
     MÚSICA OPCIONAL CON PLAYLIST (NUNCA SE REPRODUCE AUTOMÁTICAMENTE)
     ========================================================================== */
  let audioCtx = null;
  let musicPlaying = false;
  let synthTimer = null;
  let currentTrackIdx = 0;
  const bgAudio = document.getElementById("bg-audio");
  const volSlider = document.getElementById("music-volume");
  const musicBtn = document.getElementById("music-toggle");
  const musicTxt = document.getElementById("music-txt");

  const synthMelodies = [
    [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 440.0],
    [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0],
    [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 440.0]
  ];
  let melodyIdx = 0;

  function getPlaylist() {
    if (Array.isArray(CFG.playlist) && CFG.playlist.length > 0) return CFG.playlist;
    return [{ titulo: "Una canción para ti", artista: "Pensando en ti ♡", archivo: "MUSICA_1_AQUI", portada: "PORTADA_1_AQUI" }];
  }

  function getCurrentTrack() {
    const list = getPlaylist();
    return list[currentTrackIdx % list.length];
  }

  function hasCustomTrackFile(track) {
    return track.archivo && !track.archivo.includes("_AQUI");
  }

  function renderCurrentTrackUI() {
    const list = getPlaylist();
    const track = getCurrentTrack();
    const numEl = document.getElementById("vinyl-track-num");
    const titleEl = document.getElementById("vinyl-title");
    const artistEl = document.getElementById("vinyl-artist");
    const coverEl = document.getElementById("vinyl-cover");

    if (numEl) numEl.textContent = `Canción ${currentTrackIdx + 1} de ${list.length}`;
    if (titleEl) titleEl.textContent = track.titulo;
    if (artistEl) artistEl.textContent = track.artista;
    if (coverEl) {
      if (track.portada && !track.portada.includes("_AQUI")) {
        coverEl.innerHTML = `<img src="${track.portada}" alt="Portada" />`;
      } else {
        coverEl.textContent = "🎵";
      }
    }
  }

  function playSoftTone(freq, dur = 0.85) {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const vol = Math.max(0.01, parseFloat(volSlider.value) * 0.14);
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    } catch (e) {}
  }

  function stopPlayback() {
    bgAudio.pause();
    clearInterval(synthTimer);
    synthTimer = null;
    musicPlaying = false;
    syncMusicButtons();
  }

  function startPlayback() {
    const track = getCurrentTrack();
    clearInterval(synthTimer);
    synthTimer = null;
    bgAudio.pause();

    if (hasCustomTrackFile(track)) {
      if (bgAudio.getAttribute("data-src") !== track.archivo) {
        bgAudio.src = track.archivo;
        bgAudio.setAttribute("data-src", track.archivo);
      }
      bgAudio.volume = parseFloat(volSlider.value);
      bgAudio.play().catch(() => {});
    } else {
      const notes = synthMelodies[currentTrackIdx % synthMelodies.length];
      melodyIdx = 0;
      playSoftTone(notes[melodyIdx++ % notes.length]);
      synthTimer = setInterval(() => {
        playSoftTone(notes[melodyIdx++ % notes.length]);
      }, 850);
    }
    musicPlaying = true;
    syncMusicButtons();
  }

  function syncMusicButtons() {
    musicBtn.classList.toggle("active", musicPlaying);
    musicTxt.textContent = musicPlaying ? "Pausar" : "Música";

    const vinylPlayer = document.getElementById("vinyl-player");
    const vinylPlayBtn = document.getElementById("vinyl-play-btn");
    if (vinylPlayer) vinylPlayer.classList.toggle("playing", musicPlaying);
    if (vinylPlayBtn) vinylPlayBtn.textContent = musicPlaying ? "❚❚" : "▶";
  }

  function toggleMusic() {
    if (musicPlaying) stopPlayback();
    else startPlayback();
  }

  function changeTrack(delta) {
    const list = getPlaylist();
    currentTrackIdx = (currentTrackIdx + delta + list.length) % list.length;
    renderCurrentTrackUI();
    if (musicPlaying) startPlayback();
  }

  musicBtn.addEventListener("click", toggleMusic);
  const vinylPlayBtnEl = document.getElementById("vinyl-play-btn");
  if (vinylPlayBtnEl) vinylPlayBtnEl.addEventListener("click", toggleMusic);
  const vinylPrevBtn = document.getElementById("vinyl-prev-btn");
  if (vinylPrevBtn) vinylPrevBtn.addEventListener("click", () => changeTrack(-1));
  const vinylNextBtn = document.getElementById("vinyl-next-btn");
  if (vinylNextBtn) vinylNextBtn.addEventListener("click", () => changeTrack(1));
  volSlider.addEventListener("input", () => {
    if (bgAudio) bgAudio.volume = parseFloat(volSlider.value);
  });

  /* ==========================================================================
     NAVEGACIÓN ENTRE LAS 5 ETAPAS
     ========================================================================== */
  window.goToStage = function (stageNum) {
    state.stage = stageNum;
    saveState();

    document.querySelectorAll(".stage").forEach((el) => {
      el.classList.toggle("active", el.id === "stage-" + stageNum);
    });

    document.querySelectorAll(".stage-tab").forEach((tab) => {
      tab.classList.toggle("active", Number(tab.dataset.stage) === stageNum);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (stageNum === 3) {
      selectGame(state.activeGame || 1);
    } else {
      stopCatchGame();
    }
  };

  document.querySelectorAll(".stage-tab").forEach((tab) => {
    tab.addEventListener("click", () => goToStage(Number(tab.dataset.stage)));
  });

  /* ==========================================================================
     ETAPA 1: BIENVENIDA
     ========================================================================== */
  function initWelcome() {
    document.getElementById("app-brand").textContent = CFG.tituloExperiencia;
    document.getElementById("welcome-title").textContent = CFG.bienvenida.titulo;
    document.getElementById("welcome-subtitle").textContent = CFG.bienvenida.subtitulo;
    document.getElementById("welcome-start-btn").textContent = CFG.bienvenida.boton;
    document.getElementById("polaroid-caption").textContent = CFG.media.fotoPrincipalPie;

    const photoBox = document.getElementById("polaroid-photo");
    if (CFG.media.fotoPrincipal && CFG.media.fotoPrincipal !== "FOTO_PRINCIPAL_AQUI") {
      photoBox.innerHTML = `<img src="${CFG.media.fotoPrincipal}" alt="Fotografía especial" />`;
    } else {
      photoBox.innerHTML = `
        <span class="polaroid-placeholder-ico">🌸</span>
        <span class="polaroid-placeholder-txt">Espacio listo para<br>FOTO_PRINCIPAL_AQUI</span>
      `;
    }

    document.getElementById("welcome-start-btn").addEventListener("click", () => goToStage(2));

    // Reproductor de vinilo con playlist
    renderCurrentTrackUI();
  }

  function initGallery() {
    if (!CFG.galeria) return;
    document.getElementById("gallery-title").textContent = CFG.galeria.titulo;
    document.getElementById("gallery-sub").textContent = CFG.galeria.subtitulo;
    const carousel = document.getElementById("polaroid-carousel");
    carousel.innerHTML = "";

    CFG.galeria.fotos.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gallery-polaroid";
      const hasImg = item.src && !item.src.includes("_AQUI");
      card.innerHTML = `
        <div class="gallery-photo-box">
          ${
            hasImg
              ? `<img src="${item.src}" alt="${item.frase}" loading="lazy" />`
              : `<span style="font-size:2rem;">${item.icono || "🌸"}</span><span style="font-size:0.7rem; font-weight:700; color:var(--text-muted);">${item.src}</span>`
          }
        </div>
        <div class="gallery-date">${item.fecha || ""}</div>
        <div class="gallery-caption">${item.frase || ""}</div>
      `;
      carousel.appendChild(card);
    });

    // Botones ◀ y ▶ para mover el carrusel fácilmente en celular y computadora
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");
    if (prevBtn && nextBtn) {
      prevBtn.onclick = () => carousel.scrollBy({ left: -224, behavior: "smooth" });
      nextBtn.onclick = () => carousel.scrollBy({ left: 224, behavior: "smooth" });
    }

    // Permitir arrastrar con el mouse en computadora
    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    carousel.addEventListener("mousedown", (e) => {
      isDown = true;
      carousel.classList.add("dragging");
      startX = e.pageX - carousel.offsetLeft;
      startScrollLeft = carousel.scrollLeft;
    });
    window.addEventListener("mouseup", () => {
      isDown = false;
      carousel.classList.remove("dragging");
    });
    carousel.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.offsetLeft;
      carousel.scrollLeft = startScrollLeft - (x - startX) * 1.4;
    });
  }

  /* ==========================================================================
     ETAPA 2: MENSAJES PERSONALES
     ========================================================================== */
  function initMessages() {
    document.getElementById("messages-title").textContent = CFG.mensajes.titulo;
    const toGamesBtn = document.getElementById("to-games-btn");
    toGamesBtn.textContent = CFG.mensajes.botonFinal;
    toGamesBtn.addEventListener("click", () => goToStage(3));

    const list = document.getElementById("messages-list");
    list.innerHTML = "";

    CFG.mensajes.lista.forEach((msg, idx) => {
      const isRevealed = state.revealedMessages.includes(idx);
      const card = document.createElement("article");
      card.className = "message-card" + (isRevealed ? " revealed" : "");
      card.innerHTML = `
        <div class="message-top">
          <div class="message-title-wrap">
            <span class="message-ico">${msg.icono}</span>
            <h3 class="message-title">${msg.titulo}</h3>
          </div>
          <button class="pill-btn reveal-msg-btn" type="button">
            ${isRevealed ? "Abierto ♡" : "Descubrir"}
          </button>
        </div>
        <div class="message-body">${msg.texto}</div>
      `;

      const btn = card.querySelector(".reveal-msg-btn");
      btn.addEventListener("click", () => {
        if (!card.classList.contains("revealed")) {
          card.classList.add("revealed");
          btn.textContent = "Abierto ♡";
          if (!state.revealedMessages.includes(idx)) {
            state.revealedMessages.push(idx);
            saveState();
          }
          checkAllMessagesRevealed();
        }
      });

      list.appendChild(card);
    });

    checkAllMessagesRevealed();
  }

  function checkAllMessagesRevealed() {
    const toGamesBtn = document.getElementById("to-games-btn");
    if (state.revealedMessages.length >= CFG.mensajes.lista.length) {
      toGamesBtn.style.display = "inline-flex";
    }
  }

  /* ==========================================================================
     ETAPA 3: CINCO MINIJUEGOS
     ========================================================================== */
  function markGameComplete(gameNum) {
    if (!state.completedGames.includes(gameNum)) {
      state.completedGames.push(gameNum);
      saveState();
    }
    const vBox = document.getElementById("victory-" + gameNum);
    const vTxt = document.getElementById("victory-text-" + gameNum);
    if (vTxt) vTxt.textContent = CFG.juegos.victorias[gameNum];
    if (vBox) vBox.classList.add("show");
    updateGamesProgressUI();
  }

  function updateGamesProgressUI() {
    document.querySelectorAll(".game-pill").forEach((pill) => {
      const g = Number(pill.dataset.game);
      pill.classList.toggle("active", g === state.activeGame);
      pill.classList.toggle("completed", state.completedGames.includes(g));
    });

    const allDone = document.getElementById("all-games-done");
    document.getElementById("all-games-done-text").textContent = CFG.juegos.mensajeTodosCompletos;
    allDone.classList.toggle("show", state.completedGames.length >= 5);
  }

  window.selectGame = function (gameNum) {
    state.activeGame = gameNum;
    saveState();

    document.querySelectorAll(".game-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "game-" + gameNum);
    });
    updateGamesProgressUI();

    if (gameNum === 1 && state.stage === 3) {
      startCatchGame();
    } else {
      stopCatchGame();
    }

    if (gameNum === 4) {
      setTimeout(resizeScratchCanvas, 40);
    }
  };

  document.querySelectorAll(".game-pill").forEach((pill) => {
    pill.addEventListener("click", () => selectGame(Number(pill.dataset.game)));
  });

  // ---------------- JUEGO 1: ATRAPA CORAZONES ----------------
  let catchScore = 0;
  let catchInterval = null;
  let catchActive = false;

  function stopCatchGame() {
    clearInterval(catchInterval);
    catchInterval = null;
    catchActive = false;
  }

  function startCatchGame(forceReset = false) {
    stopCatchGame();
    const arena = document.getElementById("catch-arena");
    if (forceReset) {
      catchScore = 0;
      document.getElementById("catch-score").textContent = "0";
      document.getElementById("victory-1").classList.remove("show");
    }
    arena.innerHTML = "";
    if (catchScore >= 10 && !forceReset) {
      markGameComplete(1);
      return;
    }

    catchActive = true;
    spawnCatchHeart();
    catchInterval = setInterval(spawnCatchHeart, 720);
  }

  function spawnCatchHeart() {
    if (!catchActive) return;
    const arena = document.getElementById("catch-arena");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "falling-heart-target";
    const hearts = ["❤️", "💖", "💗", "💕"];
    btn.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const maxX = Math.max(10, arena.clientWidth - 52);
    btn.style.left = Math.floor(Math.random() * maxX) + "px";

    let y = -44;
    const speed = 1.6 + Math.random() * 1.4;
    let caught = false;

    const handleCatch = (e) => {
      e.preventDefault();
      if (caught || !catchActive) return;
      caught = true;
      btn.remove();
      catchScore++;
      document.getElementById("catch-score").textContent = String(catchScore);
      if (catchScore >= 10) {
        stopCatchGame();
        markGameComplete(1);
      }
    };

    btn.addEventListener("pointerdown", handleCatch);
    arena.appendChild(btn);

    function fallStep() {
      if (caught || !catchActive || !btn.isConnected) return;
      y += speed;
      btn.style.top = y + "px";
      if (y > arena.clientHeight + 20) {
        btn.remove();
      } else {
        requestAnimationFrame(fallStep);
      }
    }
    requestAnimationFrame(fallStep);
  }

  document.getElementById("catch-restart-btn").addEventListener("click", () => startCatchGame(true));

  // ---------------- JUEGO 2: ROMPECABEZAS 9 PIEZAS ----------------
  let puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let selectedTilePos = null;
  let puzzleMoves = 0;

  // Ilustración temporal bonita en SVG si aún no hay foto configurada
  const fallbackPuzzleSvg =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fbcfe8"/>
            <stop offset="50%" stop-color="#ddd6fe"/>
            <stop offset="100%" stop-color="#fde68a"/>
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#g)"/>
        <circle cx="150" cy="150" r="88" fill="#ffffff" fill-opacity="0.45"/>
        <path d="M150 212 C150 212 88 168 88 124 C88 102 106 86 126 86 C139 86 146 94 150 102 C154 94 161 86 174 86 C194 86 212 102 212 124 C212 168 150 212 150 212 Z" fill="#db5b89"/>
        <text x="150" y="255" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#5a223b">Para ti ♡</text>
      </svg>
    `);

  function getPuzzleImage() {
    if (CFG.media.fotoRompecabezas && CFG.media.fotoRompecabezas !== "FOTO_ROMPECABEZAS_AQUI") {
      return CFG.media.fotoRompecabezas;
    }
    return fallbackPuzzleSvg;
  }

  function shufflePuzzle() {
    puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    for (let i = puzzleOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [puzzleOrder[i], puzzleOrder[j]] = [puzzleOrder[j], puzzleOrder[i]];
    }
    if (puzzleOrder.every((v, i) => v === i)) {
      [puzzleOrder[0], puzzleOrder[1]] = [puzzleOrder[1], puzzleOrder[0]];
    }
    puzzleMoves = 0;
    selectedTilePos = null;
    document.getElementById("puzzle-moves").textContent = "0";
    document.getElementById("victory-2").classList.remove("show");
    renderPuzzle();
  }

  function renderPuzzle() {
    const grid = document.getElementById("puzzle-grid");
    const imgUrl = getPuzzleImage();
    grid.innerHTML = "";

    puzzleOrder.forEach((pieceIdx, pos) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "puzzle-tile" + (selectedTilePos === pos ? " selected" : "");
      const row = Math.floor(pieceIdx / 3);
      const col = pieceIdx % 3;
      tile.style.backgroundImage = `url("${imgUrl}")`;
      tile.style.backgroundSize = "300% 300%";
      tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
      tile.textContent = String(pieceIdx + 1);
      tile.setAttribute("aria-label", "Pieza " + (pieceIdx + 1));

      tile.addEventListener("click", () => {
        if (selectedTilePos === null) {
          selectedTilePos = pos;
          renderPuzzle();
        } else if (selectedTilePos === pos) {
          selectedTilePos = null;
          renderPuzzle();
        } else {
          [puzzleOrder[selectedTilePos], puzzleOrder[pos]] = [puzzleOrder[pos], puzzleOrder[selectedTilePos]];
          selectedTilePos = null;
          puzzleMoves++;
          document.getElementById("puzzle-moves").textContent = String(puzzleMoves);
          renderPuzzle();

          if (puzzleOrder.every((v, i) => v === i)) {
            markGameComplete(2);
          }
        }
      });

      grid.appendChild(tile);
    });
  }

  document.getElementById("puzzle-restart-btn").addEventListener("click", shufflePuzzle);

  // ---------------- JUEGO 3: ENCUENTRA LAS PAREJAS (12 TARJETAS) ----------------
  const pairIcons = ["🌸", "💖", "🦋", "✨", "🍓", "🌙"];
  let memFlipped = [];
  let memMatched = 0;
  let memMoves = 0;
  let memLock = false;

  function initMemoryGame() {
    const grid = document.getElementById("memory-grid");
    grid.innerHTML = "";
    memFlipped = [];
    memMatched = 0;
    memMoves = 0;
    memLock = false;
    document.getElementById("mem-moves").textContent = "0";
    document.getElementById("mem-pairs").textContent = "0";
    document.getElementById("victory-3").classList.remove("show");

    const deck = [...pairIcons, ...pairIcons].sort(() => Math.random() - 0.5);
    deck.forEach((sym) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mem-tile";
      btn.dataset.sym = sym;
      btn.textContent = "♡";

      btn.addEventListener("click", () => {
        if (memLock || btn.classList.contains("open") || btn.classList.contains("matched")) return;
        btn.classList.add("open");
        btn.textContent = sym;
        memFlipped.push(btn);

        if (memFlipped.length === 2) {
          memLock = true;
          memMoves++;
          document.getElementById("mem-moves").textContent = String(memMoves);
          const [a, b] = memFlipped;
          if (a.dataset.sym === b.dataset.sym) {
            a.classList.add("matched");
            b.classList.add("matched");
            memMatched++;
            document.getElementById("mem-pairs").textContent = String(memMatched);
            memFlipped = [];
            memLock = false;
            if (memMatched === pairIcons.length) {
              markGameComplete(3);
            }
          } else {
            setTimeout(() => {
              a.classList.remove("open");
              b.classList.remove("open");
              a.textContent = "♡";
              b.textContent = "♡";
              memFlipped = [];
              memLock = false;
            }, 680);
          }
        }
      });

      grid.appendChild(btn);
    });
  }

  document.getElementById("mem-restart-btn").addEventListener("click", initMemoryGame);

  // ---------------- JUEGO 4: DESCUBRE EL SECRETO (RASPA) ----------------
  const scratchCanvas = document.getElementById("scratch-canvas");
  const scratchCtx = scratchCanvas.getContext("2d");
  let scratching = false;
  let scratchDone = false;

  function resizeScratchCanvas() {
    const rect = scratchCanvas.parentElement.getBoundingClientRect();
    if (!rect.width) return;
    scratchCanvas.width = rect.width;
    scratchCanvas.height = rect.height;
    paintScratchCover();
  }

  function paintScratchCover() {
    scratchDone = false;
    scratchCanvas.style.opacity = "1";
    scratchCanvas.style.pointerEvents = "auto";
    document.getElementById("scratch-pct").textContent = "0%";
    document.getElementById("victory-4").classList.remove("show");

    const w = scratchCanvas.width;
    const h = scratchCanvas.height;
    scratchCtx.globalCompositeOperation = "source-over";
    const grad = scratchCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f3c5d9");
    grad.addColorStop(0.5, "#d8b4fe");
    grad.addColorStop(1, "#f5d0a9");
    scratchCtx.fillStyle = grad;
    scratchCtx.fillRect(0, 0, w, h);

    scratchCtx.fillStyle = "#5a223b";
    scratchCtx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
    scratchCtx.textAlign = "center";
    scratchCtx.fillText("✨ Raspa aquí para descubrir el secreto ✨", w / 2, h / 2 + 5);
  }

  function scratchAt(clientX, clientY) {
    if (scratchDone) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    scratchCtx.globalCompositeOperation = "destination-out";
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 24, 0, Math.PI * 2);
    scratchCtx.fill();
    checkScratchProgress();
  }

  function checkScratchProgress() {
    try {
      const data = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height).data;
      let cleared = 0;
      const total = data.length / 16; // muestreo rápido cada 4 píxeles
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] === 0) cleared++;
      }
      const pct = Math.min(100, Math.round((cleared / total) * 100));
      document.getElementById("scratch-pct").textContent = pct + "%";
      if (pct >= 42 && !scratchDone) {
        revealScratchCompletely();
      }
    } catch (e) {}
  }

  function revealScratchCompletely() {
    scratchDone = true;
    scratchCanvas.style.opacity = "0";
    scratchCanvas.style.pointerEvents = "none";
    document.getElementById("scratch-pct").textContent = "100%";
    markGameComplete(4);
  }

  scratchCanvas.addEventListener("pointerdown", (e) => {
    scratching = true;
    scratchAt(e.clientX, e.clientY);
  });
  scratchCanvas.addEventListener("pointermove", (e) => {
    if (scratching) scratchAt(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => { scratching = false; });

  document.getElementById("scratch-reveal-btn").addEventListener("click", revealScratchCompletely);
  document.getElementById("scratch-reset-btn").addEventListener("click", paintScratchCover);

  // ---------------- JUEGO 5: ENCUENTRA EL CORAZÓN PERDIDO ----------------
  const sceneElements = [
    { icon: "🌸", top: "14%", left: "14%" },
    { icon: "⭐", top: "18%", left: "46%" },
    { icon: "🦋", top: "16%", left: "76%" },
    { icon: "🌷", top: "45%", left: "22%" },
    { icon: "☁️", top: "42%", left: "54%" },
    { icon: "✨", top: "48%", left: "80%" },
    { icon: "🌼", top: "74%", left: "16%" },
    { icon: "💖", top: "72%", left: "48%", isTarget: true },
    { icon: "🎀", top: "75%", left: "78%" }
  ];
  let findTries = 0;

  function initFindHeartGame() {
    const scene = document.getElementById("hidden-scene");
    const status = document.getElementById("find-status");
    scene.innerHTML = "";
    findTries = 0;
    status.textContent = "Explora la escena ✨";
    document.getElementById("victory-5").classList.remove("show");

    sceneElements.forEach((elData) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scene-item";
      btn.style.top = elData.top;
      btn.style.left = elData.left;
      // El corazón especial se camufla inicialmente como una flor discreta hasta tocarlo o dar pista
      btn.textContent = elData.isTarget ? "🌺" : elData.icon;
      if (elData.isTarget) btn.id = "hidden-heart-target";

      btn.addEventListener("click", () => {
        if (elData.isTarget) {
          btn.textContent = "💖";
          btn.classList.add("hint-glow");
          status.textContent = "¡Lo encontraste! 💖";
          markGameComplete(5);
        } else {
          findTries++;
          btn.style.opacity = "0.45";
          status.textContent = findTries >= 3
            ? "Pista: mira en la parte inferior del centro 🌸"
            : "Aquí no está, sigue buscando ✨";
        }
      });

      scene.appendChild(btn);
    });
  }

  document.getElementById("find-hint-btn").addEventListener("click", () => {
    const target = document.getElementById("hidden-heart-target");
    if (target) target.classList.add("hint-glow");
    document.getElementById("find-status").textContent = "✨ Algo brilla abajo en el centro...";
  });

  document.getElementById("find-reset-btn").addEventListener("click", initFindHeartGame);

  /* ==========================================================================
     ETAPA 4: PREGUNTAS INTERACTIVAS
     ========================================================================== */
  function renderQuiz() {
    document.getElementById("quiz-title").textContent = CFG.preguntas.titulo;
    document.getElementById("quiz-final-msg").textContent = CFG.preguntas.mensajeFinal;
    const toLetterBtn = document.getElementById("to-letter-btn");
    toLetterBtn.textContent = CFG.preguntas.botonFinal;
    toLetterBtn.onclick = () => goToStage(5);

    const total = CFG.preguntas.lista.length;
    const quizCard = document.getElementById("quiz-card");
    const doneCard = document.getElementById("quiz-done-card");

    if (state.quizIndex >= total) {
      quizCard.style.display = "none";
      doneCard.style.display = "block";
      return;
    }

    quizCard.style.display = "block";
    doneCard.style.display = "none";

    const currentQ = CFG.preguntas.lista[state.quizIndex];
    document.getElementById("quiz-progress").textContent = `Pregunta ${state.quizIndex + 1} de ${total}`;
    document.getElementById("question-title").textContent = currentQ.pregunta;

    const stack = document.getElementById("options-stack");
    const reactionBox = document.getElementById("reaction-box");
    const nextBtn = document.getElementById("quiz-next-btn");
    stack.innerHTML = "";

    const savedChoice = state.quizAnswers[state.quizIndex];

    currentQ.opciones.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (savedChoice === optIdx ? " selected" : "");
      btn.textContent = opt.texto;

      btn.addEventListener("click", () => {
        state.quizAnswers[state.quizIndex] = optIdx;
        saveState();
        stack.querySelectorAll(".option-btn").forEach((b, i) => b.classList.toggle("selected", i === optIdx));
        reactionBox.textContent = opt.reaccion;
        reactionBox.classList.add("show");
        nextBtn.style.display = "inline-flex";
        nextBtn.textContent = state.quizIndex === total - 1 ? "Finalizar preguntas 💌" : "Siguiente pregunta →";
      });

      stack.appendChild(btn);
    });

    if (savedChoice !== undefined) {
      reactionBox.textContent = currentQ.opciones[savedChoice].reaccion;
      reactionBox.classList.add("show");
      nextBtn.style.display = "inline-flex";
      nextBtn.textContent = state.quizIndex === total - 1 ? "Finalizar preguntas 💌" : "Siguiente pregunta →";
    } else {
      reactionBox.classList.remove("show");
      nextBtn.style.display = "none";
    }

    nextBtn.onclick = () => {
      state.quizIndex++;
      saveState();
      renderQuiz();
    };
  }

  /* ==========================================================================
     ETAPA 5: CARTA FINAL
     ========================================================================== */
  function initLetter() {
    document.getElementById("letter-title").textContent = CFG.carta.titulo;
    const paper = document.getElementById("letter-paper");
    paper.innerHTML =
      CFG.carta.parrafos.map((p) => `<p>${p}</p>`).join("") +
      `<div class="letter-signature">${CFG.carta.firma}</div>`;

    const envBtn = document.getElementById("envelope-btn");
    const envLabel = document.getElementById("envelope-label");

    function syncLetterUI() {
      envBtn.classList.toggle("open", state.letterOpen);
      paper.classList.toggle("open", state.letterOpen);
      envBtn.setAttribute("aria-expanded", String(state.letterOpen));
      envLabel.textContent = state.letterOpen ? "Toca para cerrar el sobre ✉️" : "Toca para abrir 💌";
    }

    envBtn.addEventListener("click", () => {
      state.letterOpen = !state.letterOpen;
      saveState();
      syncLetterUI();
    });

    syncLetterUI();
  }

  /* ==========================================================================
     REINICIO E INICIALIZACIÓN GENERAL
     ========================================================================== */
  document.getElementById("reset-all-btn").addEventListener("click", () => {
    if (confirm("¿Quieres reiniciar tu avance desde el principio?")) {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      location.reload();
    }
  });

  document.getElementById("games-title").textContent = CFG.juegos.titulo;
  document.getElementById("games-subtitle").textContent = CFG.juegos.subtitulo;
  document.getElementById("scratch-secret-text").textContent = CFG.juegos.victorias[4];

  initAmbientParticles();
  initWelcome();
  initMessages();
  initGallery();
  shufflePuzzle();
  initMemoryGame();
  initFindHeartGame();
  renderQuiz();
  initLetter();

  // Restaurar victorias guardadas
  state.completedGames.forEach((g) => {
    const vBox = document.getElementById("victory-" + g);
    const vTxt = document.getElementById("victory-text-" + g);
    if (vTxt) vTxt.textContent = CFG.juegos.victorias[g];
    if (vBox) vBox.classList.add("show");
  });
  updateGamesProgressUI();
  goToStage(state.stage || 1);
})();
