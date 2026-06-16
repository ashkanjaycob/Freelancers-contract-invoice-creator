require('dotenv').config();
const express = require('express');
const bot = require('./bots/telegram.bot');

const app = express();
app.use(express.json());

// Launch the Telegram Bot
bot.launch()
  .then(() => console.log('🤖 Telegram bot is UP and ready for manual entry'))
  .catch((err) => console.error('❌ Telegram bot launch error:', err));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

app.get('/', (req, res) => {
  res.send('e-Contract API is running with Supabase!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});