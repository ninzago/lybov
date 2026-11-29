// ==========================================
// FIREBASE CONFIG (без Storage)
// ==========================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD4J71ChqUIA08X2EFUIebEeMdEQsvYvYQ",
  authDomain: "vasybot-25066.firebaseapp.com",
  databaseURL: "https://vasybot-25066-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vasybot-25066",
  storageBucket: "vasybot-25066.firebasestorage.app", // Оставили, но не используем
  messagingSenderId: "660568783375",
  appId: "1:660568783375:web:f0da8f8db2286ffd07c17a",
  measurementId: "G-Q4ED88CFJJ"
};

const FIREBASE_ENABLED = true;

if (FIREBASE_ENABLED) {
  document.write('<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"><\/script>');
  document.write('<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js"><\/script>');
  // Скрипт Storage убран
}