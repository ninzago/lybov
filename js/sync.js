const Sync = {
  db: null,
  ready: false,

  init() {
    if (FIREBASE_ENABLED && typeof firebase !== 'undefined') {
      try {
        firebase.initializeApp(FIREBASE_CONFIG);
        this.db = firebase.database();
        this.ready = true;
        console.log('🔥 Firebase подключён — синхронизация активна');
      } catch (e) {
        console.error('Ошибка Firebase:', e);
        this.ready = false;
      }
    } else {
      console.log('💾 Локальный режим (localStorage)');
    }
  },

  listen(path, callback) {
    if (this.ready) {
      this.db.ref(path).on('value', (snap) => {
        callback(snap.val() || []);
      });
    } else {
      const key = 'vasybot_' + path;
      const read = () => {
        try { callback(JSON.parse(localStorage.getItem(key)) || []); }
        catch { callback([]); }
      };
      read();
      window.addEventListener('storage', (e) => {
        if (e.key === key) read();
      });
    }
  },

  write(path, data) {
    if (this.ready) {
      return this.db.ref(path).set(data);
    } else {
      localStorage.setItem('vasybot_' + path, JSON.stringify(data));
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'vasybot_' + path,
        newValue: JSON.stringify(data)
      }));
      return Promise.resolve();
    }
  },

  // Загрузка фото: конвертация в Base64 и сохранение в базу
  uploadPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result); // возвращает base64
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });
  }
};

Sync.init();