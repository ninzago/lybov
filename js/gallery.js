const Gallery = {
  path: 'photos',
  cache: [],

  init() {
    const container = document.getElementById('gallery');
    if (!container) return;

    const uploadHtml = `<div style="margin:15px 0;text-align:center;"><input type="file" id="photoUpload" accept="image/*" style="display:none"><button class="btn" id="photoUploadBtn">📷 Добавить фото</button></div>`;
    container.insertAdjacentHTML('beforebegin', uploadHtml);
    
    document.getElementById('photoUploadBtn').addEventListener('click', () => document.getElementById('photoUpload').click());
    
    document.getElementById('photoUpload').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      // Ограничение размера, чтобы база не забилась
      if (file.size > 2 * 1024 * 1024) { 
        alert('Фото больше 2 МБ. Пожалуйста, выбери фото меньшего размера (Base64 занимает много места в базе).'); 
        return; 
      }
      
      try {
        // Конвертируем в Base64 через Sync
        const base64Url = await Sync.uploadPhoto(file);
        
        // Сохраняем в базу
        Sync.write(this.path, [...this.cache, { 
          id: Date.now(), 
          src: base64Url, 
          author: localStorage.getItem('vasybot_user') || 'Гость' 
        }]);
        
        alert('Фото успешно добавлено!');
      } catch (err) {
        console.error(err);
        alert('Ошибка загрузки фото.');
      }
      e.target.value = '';
    });

    Sync.listen(this.path, (data) => {
      this.cache = Array.isArray(data) ? data : Object.values(data || {});
      this.render();
    });

    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImg');
    document.getElementById('modalClose').addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
  },

  render() {
    const container = document.getElementById('gallery');
    if (!container) return;
    container.innerHTML = '';

    const photos = this.cache.length > 0 ? this.cache : CONFIG.photos;

    photos.forEach(photo => {
      const item = document.createElement('div');
      item.className = 'gallery-item';

      if (photo.src && photo.src.trim() !== '') {
        item.innerHTML = `<img src="${photo.src}" alt="Наше фото">`;
        item.addEventListener('click', () => {
          document.getElementById('modalImg').src = photo.src;
          document.getElementById('galleryModal').classList.add('active');
        });
      } else {
        item.textContent = photo.emoji || '💑';
      }
      container.appendChild(item);
    });
  }
};