const Gallery = {
  path: 'photos',
  cache: [],
  init() {
    const container = document.getElementById('gallery');
    if (!container) return;

    // Добавляем кнопку загрузки
    container.insertAdjacentHTML('beforebegin', `<div style="margin:15px 0;text-align:center;"><input type="file" id="photoUpload" accept="image/*" style="display:none"><button class="btn" id="photoUploadBtn">📷 Добавить фото</button></div>`);
    
    document.getElementById('photoUploadBtn').onclick = () => document.getElementById('photoUpload').click();
    document.getElementById('photoUpload').onchange = async (e) => {
      const file = e.target.files[0];
      if (!file || file.size > 2 * 1024 * 1024) return alert('Фото до 2 МБ!');
      const base64 = await Sync.uploadPhoto(file);
      Sync.write(this.path, [...this.cache, { id: Date.now(), src: base64, author: localStorage.getItem('vasybot_user') || 'Гость' }]);
      e.target.value = '';
    };

    // Слушаем базу
    Sync.listen(this.path, (data) => {
      this.cache = Array.isArray(data) ? data : Object.values(data || {});
      this.render();
    });

    // Закрытие большой модалки
    document.getElementById('modalClose').onclick = () => document.getElementById('galleryModal').classList.remove('active');
  },

  removePhoto(id) {
    if (confirm('Удалить это фото навсегда? (увидят все)')) {
      Sync.write(this.path, this.cache.filter(p => p.id !== id));
    }
  },

  render() {
    const container = document.getElementById('gallery');
    if (!container) return;
    container.innerHTML = '';
    
    const photos = this.cache.length > 0 ? this.cache : CONFIG.photos;
    
    photos.forEach(p => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      
      if (p.src) {
        item.innerHTML = `<img src="${p.src}">`;
        
        // === ЛОГИКА УДАЛЕНИЯ ===
        if (p.id) {
          let pressTimer;
          
          // Долгое нажатие (для телефонов и ПК)
          const startPress = (e) => {
            e.preventDefault();
            pressTimer = setTimeout(() => {
              if (confirm('Удалить это фото?')) {
                this.removePhoto(p.id);
              }
            }, 600); // 600 мс — время долгого нажатия
          };
          
          const cancelPress = () => {
            clearTimeout(pressTimer);
          };

          // Слушатели для долгого нажатия
          item.addEventListener('mousedown', startPress);
          item.addEventListener('touchstart', startPress);
          
          // Отмена, если отпустили палец или мышку
          item.addEventListener('mouseup', cancelPress);
          item.addEventListener('mouseleave', cancelPress);
          item.addEventListener('touchend', cancelPress);
          item.addEventListener('touchmove', cancelPress);

          // Правый клик (для ПК) — альтернатива
          item.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if (confirm('Удалить это фото?')) {
              this.removePhoto(p.id);
            }
          });
        }
        
        // Обычный клик — открыть на весь экран
        item.onclick = () => { 
          document.getElementById('modalImg').src = p.src; 
          document.getElementById('galleryModal').classList.add('active'); 
        };
      } else {
        item.textContent = p.emoji;
      }
      container.appendChild(item);
    });
  }
};