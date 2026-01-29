const mineflayer = require('mineflayer');
const http = require('http');

// Это нужно, чтобы Render не выключал бота бесплатно
http.createServer((req, res) => res.end('Bot is alive!')).listen(process.env.PORT || 3000);

const bot = mineflayer.createBot({
  host: 'gocraft.b2t.world', // Адрес сервера из твоих логов
  port: 25565,
  username: 'PavelDurak',   // Твой ник
  version: '1.21.11',       // Твоя исправленная версия
  checkTimeoutInterval: 60000
});

bot.on('login', () => {
  console.log('Бот успешно зашел на сервер!');
});

// Авто-логин (если сервер просит пароль)
bot.on('message', (jsonMsg) => {
  const message = jsonMsg.toString();
  if (message.includes('/login')) {
    bot.chat('/login ТВОЙ_ПАРОЛЬ'); // Замени ТВОЙ_ПАРОЛЬ на настоящий
  }
});

// Чтобы не вылетал при ошибках
bot.on('error', (err) => console.log('Ошибка:', err.message));
bot.on('kicked', (reason) => console.log('Кикнули с сервера:', reason));

// Перезаход при вылете
bot.on('end', () => {
  console.log('Связь потеряна, перезахожу через 10 секунд...');
  setTimeout(() => process.exit(1), 10000); 
});
