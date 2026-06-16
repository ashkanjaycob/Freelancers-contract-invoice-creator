require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const bot = require('./bots/telegram.bot');

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
app.use(express.json());

// Enable CORS for all origins
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Launch the Telegram Bot
bot.launch()
  .then(() => console.log('🤖 Telegram bot is UP and ready for manual entry'))
  .catch((err) => console.error('❌ Telegram bot launch error:', err));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

app.get('/', (req, res) => {
  res.send('e-Contract API is running with Supabase!');
});

// درگاه دریافت امضا و بروزرسانی قرارداد
app.post('/api/sign-contract', async (req, res) => {
  const { contractId, signature, securityLog } = req.body;

  if (!contractId || !signature) {
    return res.status(400).json({ error: 'اطلاعات ناقص است' });
  }

  try {
    // ۱. آپدیت وضعیت قرارداد در Supabase به "امضا شده"
    const { data, error } = await supabase
      .from('contracts')
      .update({ status: 'Signed' })
      .eq('id', contractId)
      .select();

    if (error) {
      console.error('Supabase update error:', error);
      return res.status(500).json({ error: 'خطا در بروزرسانی دیتابیس' });
    }

    console.log(`✅ امضای قرارداد ${contractId} با موفقیت دریافت شد!`);
    if (securityLog) {
      console.log('IP مشتری:', securityLog.ip);
      console.log('User Agent مشتری:', securityLog.userAgent);
      console.log('زمان امضا:', securityLog.timestamp);
    }

    // ارسال تاییدیه به فرانتاند
    res.status(200).json({ message: 'قرارداد امضا شد', data });
  } catch (error) {
    console.error('Error saving signature:', error);
    res.status(500).json({ error: 'خطای سرور' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});