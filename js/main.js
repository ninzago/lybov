// ==========================================
// РАЗВОРАЧИВАНИЕ В TELEGRAM MINI APP
// ==========================================
if (window.Telegram && window.Telegram.WebApp) {
  window.Telegram.WebApp.expand();
  window.Telegram.WebApp.setHeaderColor('#ffe0ec');
}

const User = {
  init() {
    const el = document.getElementById('currentUser');
    if (el) el.textContent = localStorage.getItem('vasybot_user') || 'Гость';
    document.getElementById('changeUserBtn')?.addEventListener('click', () => {
      const name = prompt('Как тебя зовут?', localStorage.getItem('vasybot_user') || '');
      if (name && name.trim()) { 
        localStorage.setItem('vasybot_user', name.trim()); 
        if (el) el.textContent = name.trim(); 
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  User.init(); 
  Counter.init(); 
  Compliments.init(); 
  Gallery.init(); 
  Music.init(); 
  Calendar.init(); 
  Achievements.init(); 
  Games.init(); 
  Memories.init(); 
  Secrets.init(); 
  Theme.init();

  const loveList = document.getElementById('loveList');
  if (loveList && CONFIG.loveReasons) CONFIG.loveReasons.forEach(r => loveList.innerHTML += `<li>${r}</li>`);

  const actionBox = document.getElementById('actionBox');
  document.getElementById('loveBtn')?.addEventListener('click', () => { actionBox.textContent = "Я люблю тебя больше всего на свете! ❤️"; });
  document.getElementById('hugBtn')?.addEventListener('click', () => { actionBox.textContent = "🤗 *крепко-крепко обнимаю тебя*"; });
  document.getElementById('kissBtn')?.addEventListener('click', () => { actionBox.textContent = "😘 *нежно целую в щёчку*"; });

  const heartsContainer = document.getElementById('heartsBg');
  if (heartsContainer) {
    const heartSymbols = ['💗', '💕', '💖', '🌸', '💞', '🌷'];
    for (let i = 0; i < 15; i++) {
      const span = document.createElement('span');
      span.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      span.style.left = Math.random() * 100 + '%'; 
      span.style.fontSize = (16 + Math.random() * 20) + 'px'; 
      span.style.animationDuration = (10 + Math.random() * 10) + 's'; 
      span.style.animationDelay = (Math.random() * 10) + 's';
      heartsContainer.appendChild(span);
    }
  }
});

// ==========================================
// ПАРОЛЬ
// ==========================================
const Auth = {
  password: 'vasilisa2026',
  check() {
    if (window.location.pathname.includes('invite.html') || localStorage.getItem('site_auth') === 'true') return;
    document.body.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; min-height:100vh; background: #ffe0ec; font-family: 'Segoe UI', sans-serif; padding: 20px;"><div style="background: white; padding: 40px; border-radius: 24px; text-align: center; max-width: 400px; width: 100%;"><h2 style="color: #d6336c;">🔒 Вход</h2><input type="password" id="authPass" placeholder="Пароль" style="width: 100%; padding: 15px; border-radius: 30px; border: 2px solid #ffb3d1; margin-bottom: 15px; text-align: center;"><button id="authBtn" style="width: 100%; padding: 15px; border-radius: 30px; background: #d6336c; color: white;">Войти</button><p id="authError" style="color: red; display: none;">Неверный пароль!</p></div></div>`;
    document.getElementById('authBtn').onclick = () => {
      if (document.getElementById('authPass').value === this.password) { 
        localStorage.setItem('site_auth', 'true'); 
        window.location.reload(); 
      } else { 
        document.getElementById('authError').style.display = 'block'; 
      }
    };
  }
};
Auth.check();