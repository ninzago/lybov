const BOT_TOKEN = '9217415662:AAH860WLSC0bB67R4bNe_p_lW8gc5d6Dvl8';
const SITE_URL = 'https://твой-сайт.vercel.app';

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') {
      return new Response('Bot is running', { status: 200 });
    }

    try {
      const update = await request.json();
      const message = update.message;

      if (!message || !message.text) {
        return new Response('OK', { status: 200 });
      }

      const chatId = message.chat.id;
      const text = message.text.trim();

      let reply = '';

      if (text === '/start') {
        reply = `Привет! Я бот для Василисы 💕\n\n` +
          `Доступные команды:\n` +
          `/app — Открыть сайт\n` +
          `/love — Сказать «Я люблю тебя»\n` +
          `/dates — Наши встречи\n` +
          `/quiz — Викторина\n` +
          `/games — Мини-игры\n` +
          `/help — Помощь`;
      } else if (text === '/app') {
        reply = `Открывай сайт: ${SITE_URL}`;
      } else if (text === '/love') {
        reply = 'Я люблю тебя больше всех на свете! ❤️';
      } else if (text === '/dates') {
        reply = 'Наши встречи можно посмотреть на сайте в разделе «Планировщик» 💕';
      } else if (text === '/quiz') {
        reply = 'Викторина ждёт тебя на сайте! Проверь, насколько хорошо ты меня знаешь 🧠';
      } else if (text === '/games') {
        reply = 'Мини-игры на сайте: «Найди сердечко», «Поймай снежинку», «Собери ёлочку» 🎮';
      } else if (text === '/help') {
        reply = `Команды:\n` +
          `/start — Начать\n` +
          `/app — Открыть сайт\n` +
          `/love — Признание\n` +
          `/dates — Встречи\n` +
          `/quiz — Викторина\n` +
          `/games — Игры`;
      } else {
        reply = 'Неизвестная команда. Напиши /help';
      }

      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: reply,
          parse_mode: 'Markdown'
        })
      });

      return new Response('OK', { status: 200 });
    } catch (e) {
      console.error('Error:', e);
      return new Response('Error', { status: 500 });
    }
  }
};