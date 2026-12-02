const Games = {
  init() {
    document.getElementById('gameHeartBtn').onclick = () => this.startHeartGame();
    document.getElementById('gameQuizBtn').onclick = () => this.startQuiz(); // Изменено тут
    document.getElementById('gameSnowBtn').onclick = () => this.startSnowCatch();
    document.getElementById('gameMatchBtn').onclick = () => this.startTreeMatch();
  },

  // ==========================================
  // ИГРА 1: Найди сердечко
  // ==========================================
  startHeartGame() {
    const area = document.getElementById('gameArea');
    area.innerHTML = '<p class="quiz-question">Найди сердечко 💖</p>';
    const grid = document.createElement('div'); grid.className = 'heart-grid';
    const randomIndex = Math.floor(Math.random() * 16);
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div'); cell.className = 'heart-cell'; cell.textContent = '❓';
      cell.onclick = () => {
        if (i === randomIndex) { 
          cell.textContent = '💖'; 
          setTimeout(() => { area.innerHTML = '<p class="quiz-result">Ты нашла моё сердечко! Я тебя люблю ❤️</p>'; }, 500); 
        } else { 
          cell.textContent = '💔'; 
          cell.style.opacity = '0.5'; 
        }
      };
      grid.appendChild(cell);
    }
    area.appendChild(grid);
  },

  // ==========================================
  // ИГРА 2: Викторина (НОВАЯ)
  // ==========================================
  startQuiz() {
    const area = document.getElementById('gameArea');
    let currentQuestion = 0;
    let score = 0;

    const renderQuestion = () => {
      if (currentQuestion >= CONFIG.quiz.length) {
        // Конец викторины
        area.innerHTML = `
          <div style="text-align:center; padding: 30px; background: rgba(255,255,255,0.6); border-radius: 20px;">
            <h3 style="color: var(--accent); font-size: 1.5rem; margin-bottom: 10px;">Викторина пройдена! 🎉</h3>
            <p style="font-size: 1.2rem; color: var(--text-soft);">Правильных ответов: <strong>${score} из ${CONFIG.quiz.length}</strong></p>
            <p style="margin-top: 10px;">${score === CONFIG.quiz.length ? 'Ты знаешь меня идеально! ❤️' : 'Спасибо за попытку! 💕'}</p>
            <button class="btn mt-15" onclick="Games.startQuiz()">🔄 Пройти заново</button>
          </div>
        `;
        return;
      }

      const q = CONFIG.quiz[currentQuestion];
      area.innerHTML = `
        <div class="quiz-question">Вопрос ${currentQuestion + 1} из ${CONFIG.quiz.length}: ${q.question}</div>
        <div class="quiz-options" id="quizOptions"></div>
      `;

      const optionsContainer = document.getElementById('quizOptions');
      q.options.forEach((opt, index) => {
        const btn = document.createElement('div');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.onclick = () => {
          // Блокируем клики после ответа
          const allOptions = optionsContainer.querySelectorAll('.quiz-option');
          allOptions.forEach(o => o.style.pointerEvents = 'none');

          if (index === q.correct) {
            btn.classList.add('correct');
            score++;
          } else {
            btn.classList.add('wrong');
            // Подсвечиваем правильный
            allOptions[q.correct].classList.add('correct');
          }

          // Задержка перед следующим вопросом
          setTimeout(() => {
            currentQuestion++;
            renderQuestion();
          }, 1000);
        };
        optionsContainer.appendChild(btn);
      });
    };

    renderQuestion();
  },

  // ==========================================
  // ИГРА 3: Поймай снежинку
  // ==========================================
  startSnowCatch() {
    const area = document.getElementById('gameArea');
    let score = 0;
    let timeLeft = 20;
    let spawnTimeout = null;
    let timerInterval = null;

    area.innerHTML = `
      <div style="text-align:center;">
        <div id="snowScore" style="font-size:1.2rem;font-weight:bold;color:var(--accent);">❄️ Поймано: 0</div>
        <div id="snowTimer" style="font-size:1rem;color:var(--text-soft);">⏱ 20 сек</div>
        <div id="snowField" style="position:relative;height:300px;background:rgba(255,255,255,0.3);border-radius:16px;overflow:hidden;margin-top:10px;border:2px dashed var(--accent-light);"></div>
      </div>
    `;
    const field = document.getElementById('snowField');
    const scoreEl = document.getElementById('snowScore');
    const timerEl = document.getElementById('snowTimer');

    const spawn = () => {
      if (timeLeft <= 0) return;
      const flake = document.createElement('span');
      flake.textContent = '❄️';
      flake.style.cssText = `position:absolute;font-size:${20 + Math.random() * 20}px;left:${Math.random() * 85}%;top:-30px;cursor:pointer;transition:top 3s linear;user-select:none;`;
      flake.onclick = () => {
        score++;
        scoreEl.textContent = `❄️ Поймано: ${score}`;
        flake.remove();
      };
      field.appendChild(flake);
      requestAnimationFrame(() => { flake.style.top = '110%'; });
      setTimeout(() => flake.remove(), 3200);
      if (timeLeft > 0) spawnTimeout = setTimeout(spawn, 300 + Math.random() * 400);
    };
    spawn();

    timerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = `⏱ ${timeLeft} сек`;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        if (spawnTimeout) clearTimeout(spawnTimeout);
        field.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:1.3rem;font-weight:bold;color:var(--accent);">🎉 Поймано: ${score} снежинок!</div>`;
      }
    }, 1000);
  },

  // ==========================================
  // ИГРА 4: Собери ёлочку
  // ==========================================
  startTreeMatch() {
    const area = document.getElementById('gameArea');
    const symbols = ['🎄', '🎁', '⭐', '❄️', '🍬', '🔔'];
    const deck = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    let flipped = [];
    let matched = 0;
    let moves = 0;
    let lock = false;

    area.innerHTML = `
      <div style="text-align:center;">
        <div id="matchMoves" style="font-size:1.1rem;font-weight:bold;color:var(--accent);">Ходов: 0</div>
        <div id="matchGrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:320px;margin:15px auto;"></div>
      </div>
    `;
    const grid = document.getElementById('matchGrid');
    const movesEl = document.getElementById('matchMoves');

    deck.forEach((sym, i) => {
      const card = document.createElement('div');
      card.style.cssText = 'aspect-ratio:1;background:linear-gradient(135deg,#ffd6e7,#ffb3d1);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:2rem;cursor:pointer;border:2px solid var(--accent-light);transition:all 0.3s;user-select:none;';
      card.textContent = '?';
      card.dataset.symbol = sym;
      card.dataset.index = i;

      card.onclick = () => {
        if (lock || card.textContent !== '?' || flipped.includes(card)) return;
        card.textContent = sym;
        flipped.push(card);
        if (flipped.length === 2) {
          moves++;
          movesEl.textContent = `Ходов: ${moves}`;
          lock = true;
          if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
            matched++;
            flipped = [];
            lock = false;
            if (matched === 6) {
              setTimeout(() => { grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;font-size:1.3rem;font-weight:bold;color:var(--accent);padding:40px;">🎄 Ёлочка собрана за ${moves} ходов!</div>`; }, 400);
            }
          } else {
            setTimeout(() => {
              flipped.forEach(c => c.textContent = '?');
              flipped = [];
              lock = false;
            }, 700);
          }
        }
      };
      grid.appendChild(card);
    });
  }
};