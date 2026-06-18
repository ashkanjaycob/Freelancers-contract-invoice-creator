require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const bot = require('./bots/telegram.bot');
const { generateContractPDF } = require('./services/pdf.services');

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

    // ۵. Trigger n8n webhook if configured
    if (process.env.N8N_WEBHOOK_SIGNED) {
      try {
        await fetch(process.env.N8N_WEBHOOK_SIGNED, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'contract_signed',
            contractId: contractId,
            employer: { name: contractData.employer_name, email: contractData.employer_email, phone: contractData.employer_phone },
            contractor: { name: contractData.contractor_name, email: contractData.contractor_email, phone: contractData.contractor_phone },
            amount: contractData.total_amount,
            pdfBase64: finalPdfBuffer.toString('base64')
          })
        });
      } catch (err) {
        console.error('Failed to trigger n8n webhook:', err);
      }
    }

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