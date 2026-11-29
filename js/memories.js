const Memories = {
  path: 'memories',
  cache: [],

  init() {
    const input = document.getElementById('memoryInput');
    const addBtn = document.getElementById('memoryAddBtn');
    if (!addBtn) return;

    Sync.listen(this.path, (data) => {
      this.cache = Array.isArray(data) ? data : Object.values(data || {});
      this.render();
    });

    addBtn.addEventListener('click', () => {
      const text = input.value.trim();
      if (text) { this.add(text); input.value = ''; }
    });

    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addBtn.click();
    });
  },

  add(text) {
    const item = { id: Date.now(), text, author: localStorage.getItem('vasybot_user') || 'Гость', time: new Date().toISOString() };
    Sync.write(this.path, [...this.cache, item]);
  },

  remove(id) {
    if (!confirm('Удалить это воспоминание? (увидят все)')) return;
    Sync.write(this.path, this.cache.filter(m => m.id !== id));
  },

  render() {
    const container = document.getElementById('memoryWall');
    if (!container) return;
    container.innerHTML = '';

    if (this.cache.length === 0) {
      container.innerHTML = '<div class="memory-empty">Пока нет воспоминаний. Добавь первое! 💕</div>';
      return;
    }

    this.cache.forEach(m => {
      const text = typeof m === 'string' ? m : m.text;
      const id = typeof m === 'string' ? null : m.id;
      const author = typeof m === 'string' ? '' : m.author;
      const div = document.createElement('div');
      div.className = 'memory-item';
      div.innerHTML = `
        <div class="memory-text">${text}</div>
        ${author ? `<div style="font-size:0.75rem;color:#b06a85;margin-top:4px;">— ${author}</div>` : ''}
        ${id ? `<button class="memory-delete" title="Удалить">×</button>` : ''}
      `;
      if (id) div.querySelector('.memory-delete').addEventListener('click', () => this.remove(id));
      container.appendChild(div);
    });
  }
};