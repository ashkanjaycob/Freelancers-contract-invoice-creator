require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const bot = require('./bots/telegram.bot');
const { generateContractPDF } = require('./services/pdf.services');
const { sendSignedContractEmail } = require('./services/email.services');
const { appendContractToSheet } = require('./services/appsScript.services');

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

// Launch the Telegram Bot
bot.launch()
  .then(() => console.log('🤖 Telegram bot is UP and ready for manual entry'))
  .catch((err) => console.error('❌ Telegram bot launch error:', err));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));

app.get('/', (req, res) => {
  res.send('e-Contract API is running with Supabase!');
});

// Endpoint to check if a contract is already signed
app.get('/api/contract/:id/status', async (req, res) => {
  const contractId = req.params.id;
  if (!contractId) return res.status(400).json({ error: 'Missing contract ID' });

  try {
    const { data, error } = await supabase
      .from('contracts')
      .select('status')
      .eq('id', contractId)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json({ status: data.status });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint to fetch custom template
app.get('/api/get-template', async (req, res) => {
  const telegram_id = req.query.telegram_id;
  if (!telegram_id) return res.status(400).json({ error: 'Missing telegram_id' });

  try {
    const { data, error } = await supabase
      .from('users')
      .select('custom_template')
      .eq('telegram_id', telegram_id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    res.json({ template: data ? data.custom_template : null });
  } catch (error) {
    console.error('Error fetching template:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint to save custom template
app.post('/api/save-template', async (req, res) => {
  const { telegram_id, html_content } = req.body;
  if (!telegram_id || html_content === undefined) return res.status(400).json({ error: 'Missing information' });

  try {
    const { error } = await supabase
      .from('users')
      .update({ custom_template: html_content || null })
      .eq('telegram_id', telegram_id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error('Error saving template:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint to save profile signature
app.post('/api/save-profile-signature', async (req, res) => {
  const { telegram_id, signature } = req.body;

  if (!telegram_id || !signature) {
    return res.status(400).json({ error: 'Missing information' });
  }

  try {
    const { error } = await supabase
      .from('users')
      .update({ signature })
      .eq('telegram_id', telegram_id);

    if (error) throw error;

    // Send Telegram notifications
    try {
      const defaultGif = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3V4MHUxdmppZnkwbHFnZjhyMXoyY2F5YmtkY3IwbDdxZjE0d2YxeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oKIPnAiaMCws8nruo/giphy.gif';
      const gifUrl = process.env.TUTORIAL_GIF_URL || defaultGif;
      
      // 1. Send success message & google sheet tip
      await bot.telegram.sendMessage(
        telegram_id,
        `✍️ <b>Permanent Signature Saved!</b>\n\n` +
        `Your digital signature has been successfully registered. All future contracts you create will automatically include this signature.\n\n` +
        `📊 <b>Google Sheet Sync (Optional):</b>\n` +
        `You can connect a Google Sheet to automatically sync and log all contract details locally. This is <b>entirely optional</b> and not required.\n` +
        `To set it up, type /settings and select <b>Connect Google Sheet</b>.`,
        { parse_mode: 'HTML' }
      );
      
      // 2. Send disappearing tutorial GIF
      const gifMessage = await bot.telegram.sendAnimation(
        telegram_id,
        gifUrl,
        {
          caption: `📖 <b>Bot Tutorial (Disappearing in 15 seconds)</b>\n\nHere is a quick demonstration of how the contract creation flow works!`,
          parse_mode: 'HTML'
        }
      );
      
      // Schedule deletion of the tutorial GIF after 15 seconds
      setTimeout(() => {
        bot.telegram.deleteMessage(telegram_id, gifMessage.message_id)
          .catch((err) => console.log('Tutorial GIF already deleted or failed to delete:', err.message));
      }, 15000);

      // 3. Send step-by-step introduction / help guide on how to create a contract
      await bot.telegram.sendMessage(
        telegram_id,
        `🚀 <b>How to Create Your First Contract:</b>\n\n` +
        `1️⃣ <b>Start:</b> Type /new_contract or click <b>📝 New Contract</b> below.\n` +
        `2️⃣ <b>Client Details:</b> Enter the name, address, email, and phone of the other party.\n` +
        `3️⃣ <b>Contract Terms:</b> Enter the service description, rate, currency, and governing law (country).\n` +
        `4️⃣ <b>Review Draft:</b> The bot will generate a preview. You can review the details.\n` +
        `5️⃣ <b>Sign & Send:</b> Once approved, you and your client will get unique links to sign the contract online.\n` +
        `6️⃣ <b>Completion:</b> Once both sign, a legally binding PDF is created, emailed to both parties, and archived in the database!\n\n` +
        `Ready? Click <b>📝 New Contract</b> or type /new_contract to begin!`,
        {
          parse_mode: 'HTML',
          reply_markup: {
            keyboard: [
              ['📝 New Contract', '📄 My Contracts'],
              ['⚙️ Settings', '❌ Cancel Action']
            ],
            resize_keyboard: true,
            persistent: true
          }
        }
      );
    } catch (tgError) {
      console.error('Failed to send telegram notification:', tgError);
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error saving profile signature:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// درگاه دریافت امضا و بروزرسانی قرارداد
app.post('/api/sign-contract', async (req, res) => {
  const { contractId, signature, securityLog } = req.body;

  if (!contractId || !signature) {
    return res.status(400).json({ error: 'اطلاعات ناقص است' });
  }

  try {
    // ۱. دریافت اطلاعات قرارداد از دیتابیس
    const { data: contractData, error: fetchError } = await supabase
      .from('contracts')
      .select('*')
      .eq('id', contractId)
      .single();

    if (fetchError || !contractData) {
      console.error('Fetch error:', fetchError);
      throw new Error('قرارداد یافت نشد');
    }

    // ۱.۵. Fetch creator's custom template if it exists
    const { data: creatorData } = await supabase
      .from('users')
      .select('custom_template')
      .eq('telegram_id', contractData.payment_ref_number)
      .single();

    if (creatorData && creatorData.custom_template) {
      contractData.custom_template = creatorData.custom_template;
    }

    // ۲. Determine which signature is missing and save to DB
    const updatePayload = { 
      status: 'Signed',
      security_log: securityLog
    };
    
    if (!contractData.employer_signature) {
      updatePayload.employer_signature = signature;
      contractData.employer_signature = signature;
    } else {
      updatePayload.contractor_signature = signature;
      contractData.contractor_signature = signature;
    }
    contractData.security_log = securityLog;

    const { error: updateError } = await supabase
      .from('contracts')
      .update(updatePayload)
      .eq('id', contractId);

    if (updateError) {
      console.error('Update error:', updateError);
      throw updateError;
    }

    // ۳. Generate final PDF using updated contract data
    const finalPdfBuffer = await generateContractPDF(contractData);
    
    console.log(`✅ قرارداد ${contractId} مهر و امضا شد!`);

    // ۴. ارسال پیام و فایل نهایی برای فروشنده در تلگرام
    // ابتدا از فیلد payment_ref_number دیتابیس (که آیدی چت تلگرام فروشنده را ذخیره کرده) استفاده می‌شود؛ در غیر این صورت از فایل env خوانده می‌شود.
    const SELLER_CHAT_ID = contractData.payment_ref_number || contractData.seller_chat_id || process.env.SELLER_CHAT_ID || "آیدی_عددی_تلگرام_فروشنده"; 
    
    if (SELLER_CHAT_ID && SELLER_CHAT_ID !== "آیدی_عددی_تلگرام_فروشنده") {
      await bot.telegram.sendDocument(
        SELLER_CHAT_ID,
        { 
          source: finalPdfBuffer, 
          filename: `Final_Contract_${contractData.contractor_national_id || 'signed'}.pdf` 
        },
        { 
          caption: `🎉 Congratulations! Contract signed.\n\nEmployer: ${contractData.employer_name}\nContractor: ${contractData.contractor_name}\nRegistered IP: ${securityLog ? securityLog.ip : 'Unknown'}\nStatus: Finalized ✅` 
        }
      );
      console.log(`📩 فایل نهایی قرارداد برای فروشنده به چت ${SELLER_CHAT_ID} ارسال شد.`);
    } else {
      console.warn("⚠️ آیدی عددی تلگرام فروشنده تنظیم نشده است. لطفاً SELLER_CHAT_ID را در فایل .env تعریف کنید یا چرخه را از ابتدا شروع کنید.");
    }

    // Send final signed PDF email via Nodemailer (Async background task)
    sendSignedContractEmail({
      employer: { name: contractData.employer_name, email: contractData.employer_email, phone: contractData.employer_phone },
      contractor: { name: contractData.contractor_name, email: contractData.contractor_email, phone: contractData.contractor_phone },
      pdfBase64: finalPdfBuffer.toString('base64')
    }).catch(console.error);

    // Sync Signed Contract to Google Sheets
    supabase.from('users').select('google_sheet_url').eq('telegram_id', SELLER_CHAT_ID).single().then(({ data: userData }) => {
      if (userData && userData.google_sheet_url) {
        const today = new Date().toISOString().split('T')[0];
        // Sync Signed Contract to Google Sheets and Drive
        appendContractToSheet(userData.google_sheet_url, [
          today,
          'Signed ✅',
          contractData.employer_name,
          contractData.employer_email || 'N/A',
          contractData.total_amount.toString(),
          'Check Email/Telegram for PDF' // This will be overwritten by the Apps Script with the Drive URL if pdfBase64 is passed
        ], finalPdfBuffer.toString('base64')).catch(console.error);
      }
    }).catch(console.error);

    // ۶. پاسخ موفقیت به مرورگر مشتری (Next.js)
    res.status(200).json({ message: 'قرارداد با موفقیت امضا شد' });

  } catch (error) {
    console.error('Error in signing process:', error);
    res.status(500).json({ error: 'خطای سرور در پردازش امضا' });
  }
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}

module.exports = app;