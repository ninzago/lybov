const DatesPlanner = {
  path: 'planned_dates',
  cache: [],

  init() {
    const btn = document.getElementById('addDateBtn');
    if (!btn) return;
    btn.onclick = (e) => { e.preventDefault(); this.addDate(); };

    Sync.listen(this.path, (data) => {
      this.cache = Array.isArray(data) ? data : Object.values(data || {});
      this.cache.sort((a, b) => new Date(a.date) - new Date(b.date));
      this.render();
    });
  },

  addDate() {
    const type = document.getElementById('dateType').value;
    const title = document.getElementById('dateTitle').value.trim();
    const date = document.getElementById('dateDateTime').value;
    const notes = document.getElementById('dateNotes').value.trim();

    if (!title || !date) {
      alert('Пожалуйста, заполни название и выбери дату! 💕');
      return;
    }

    const icons = { romantic: '🌹 Свидание', walk: '🚶‍♀️ Прогулка', movie: '🍿 Кино', cafe: '☕ Кафе', surprise: '🎁 Сюрприз', other: '✨ Другое' };
    const newDate = { id: Date.now(), type, typeLabel: icons[type], title, date, notes, createdBy: localStorage.getItem('vasybot_user') || 'Гость' };

    Sync.write(this.path, [...this.cache, newDate]);

    if (typeof TELEGRAM_BOT !== 'undefined' && TELEGRAM_BOT.enabled) {
      const dateStr = new Date(newDate.date).toLocaleDateString('ru-RU', {
        day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
      });

      const msg = `🗓 *Новая встреча!*\n\n` +
        `Тип: ${newDate.typeLabel}\n` +
        `Название: ${newDate.title}\n` +
        `Дата: ${dateStr}\n` +
        (newDate.notes ? `Заметки: ${newDate.notes}\n` : '') +
        `Добавил(а): ${newDate.createdBy}`;

      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT.token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_BOT.chatId,
          text: msg,
          parse_mode: 'Markdown'
        })
      }).catch(err => console.warn('Telegram notify failed:', err));
    }

    document.getElementById('dateTitle').value = '';
    document.getElementById('dateDateTime').value = '';
    document.getElementById('dateNotes').value = '';

    const params = new URLSearchParams({ type: newDate.typeLabel, title: newDate.title, date: newDate.date, notes: newDate.notes });
    window.open(`invite.html?${params.toString()}`, '_blank');
  },

  removeDate(id) {
    if (confirm('Удалить это мероприятие? (удаление увидят все)')) {
      Sync.write(this.path, this.cache.filter(d => d.id !== id));
    }
  },

  render() {
    const container = document.getElementById('plannedDatesList');
    if (!container) return;
    container.innerHTML = '';

    if (this.cache.length === 0) {
      container.innerHTML = '<div class="memory-empty">Пока ничего не запланировано. Добавь наше первое свидание (28.11)! 💕</div>';
      return;
    }

    this.cache.forEach(d => {
      const eventDate = new Date(d.date);
      const dateString = eventDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
      const div = document.createElement('div');
      div.className = 'planned-date-card';
      div.innerHTML = `
        <div class="planned-date-header">
          <span class="planned-date-type">${d.typeLabel}</span>
          <button class="memory-delete" onclick="DatesPlanner.removeDate(${d.id})" title="Удалить">×</button>
        </div>
        <div class="planned-date-title">${d.title}</div>
        <div class="planned-date-time">📅 ${dateString}</div>
        ${d.notes ? `<div class="planned-date-notes">📝 ${d.notes}</div>` : ''}
        <div style="font-size:0.75rem;color:#b06a85;margin-top:8px;">Добавил(а): ${d.createdBy}</div>
      `;
      container.appendChild(div);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => DatesPlanner.init());