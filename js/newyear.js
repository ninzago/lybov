// ==========================================
// НОВОГОДНЯЯ ТЕМА (накладывается поверх любой темы)
// ==========================================
const NewYear = {
  active: false,
  canvas: null,
  ctx: null,
  flakes: [],
  rafId: null,

  init() {
    // Кнопка-переключатель рядом с переключателем темы
    const themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) return;

    const btn = document.createElement('button');
    btn.className = 'theme-toggle newyear-toggle';
    btn.id = 'newyearToggle';
    btn.title = 'Новогоднее настроение';
    btn.textContent = '❄️';
    btn.style.top = '80px'; // под кнопкой темы
    themeBtn.parentNode.insertBefore(btn, themeBtn.nextSibling);

    // Восстанавливаем состояние
    const saved = localStorage.getItem('vasilisa_newyear') === 'true';
    if (saved) this.enable();

    btn.addEventListener('click', () => {
      this.active ? this.disable() : this.enable();
    });
  },

  enable() {
    this.active = true;
    document.body.classList.add('newyear-mode');
    localStorage.setItem('vasilisa_newyear', 'true');

    const btn = document.getElementById('newyearToggle');
    if (btn) {
      btn.textContent = '🎄';
      btn.classList.add('active');
    }

    this.startSnow();
  },

  disable() {
    this.active = false;
    document.body.classList.remove('newyear-mode');
    localStorage.setItem('vasilisa_newyear', 'false');

    const btn = document.getElementById('newyearToggle');
    if (btn) {
      btn.textContent = '❄️';
      btn.classList.remove('active');
    }

    this.stopSnow();
  },

  startSnow() {
    if (this.canvas) return;

    this.canvas = document.createElement('canvas');
    this.canvas.id = 'snowCanvas';
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    const resize = () => {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Создаём снежинки
    const count = Math.min(80, Math.floor(window.innerWidth / 15));
    this.flakes = [];
    for (let i = 0; i < count; i++) {
      this.flakes.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        r: 1 + Math.random() * 3,
        speedY: 0.3 + Math.random() * 1.2,
        speedX: -0.3 + Math.random() * 0.6,
        opacity: 0.3 + Math.random() * 0.5,
        swing: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = '#ffffff';

      this.flakes.forEach(f => {
        f.swing += 0.02;
        f.x += f.speedX + Math.sin(f.swing) * 0.4;
        f.y += f.speedY;

        // Перезапуск сверху
        if (f.y > this.canvas.height + 5) {
          f.y = -5;
          f.x = Math.random() * this.canvas.width;
        }
        if (f.x > this.canvas.width + 5) f.x = -5;
        if (f.x < -5) f.x = this.canvas.width + 5;

        this.ctx.globalAlpha = f.opacity;
        this.ctx.beginPath();
        this.ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        this.ctx.fill();
      });

      this.ctx.globalAlpha = 1;
      this.rafId = requestAnimationFrame(draw);
    };
    draw();
  },

  stopSnow() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    if (this.canvas) {
      this.canvas.remove();
      this.canvas = null;
      this.ctx = null;
    }
    this.flakes = [];
  }
};

document.addEventListener('DOMContentLoaded', () => NewYear.init());