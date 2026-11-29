const Games = {
  init() {
    document.getElementById('gameHeartBtn').addEventListener('click', () => this.startHeartGame());
    document.getElementById('gameQuizBtn').addEventListener('click', () => this.showQuizStub());
  },

  startHeartGame() {
    const area = document.getElementById('gameArea');
    area.innerHTML = '<p class="quiz-question">Найди сердечко 💖</p>';
    
    const grid = document.createElement('div');
    grid.className = 'heart-grid';
    
    const randomIndex = Math.floor(Math.random() * 16);
    
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div');
      cell.className = 'heart-cell';
      cell.textContent = '❓';
      
      cell.addEventListener('click', () => {
        if (i === randomIndex) {
          cell.textContent = '💖';
          cell.classList.add('opened');
          setTimeout(() => {
            area.innerHTML = '<p class="quiz-result">Ты нашла моё сердечко! Я тебя люблю ❤️</p>';
          }, 500);
        } else {
          cell.textContent = '💔';
          cell.style.opacity = '0.5';
        }
      });
      
      grid.appendChild(cell);
    }
    area.appendChild(grid);
  },

  // Заглушка для викторины
  showQuizStub() {
    const area = document.getElementById('gameArea');
    area.innerHTML = `
      <div style="text-align:center; padding: 40px 20px; background: rgba(255,255,255,0.5); border-radius: 20px; border: 2px dashed var(--accent-light);">
        <div style="font-size: 3.5rem; margin-bottom: 15px; animation: float 3s ease-in-out infinite;">🚧</div>
        <h3 style="color: var(--accent); font-size: 1.5rem; margin-bottom: 10px;">Викторина в разработке!</h3>
        <p style="color: var(--text-soft); font-size: 1.05rem;">Я готовлю для тебя самые интересные вопросы. Скоро сможешь проверить, насколько хорошо ты меня знаешь! 💕</p>
      </div>
    `;
  }
};