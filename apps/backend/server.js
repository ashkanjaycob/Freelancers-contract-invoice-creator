const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
// --- LIVE LOGGING INTERCEPTOR ---
global.liveLogs = [];
const originalLog = console.log;
const originalError = console.error;

function captureLog(type, args) {
  const msg = args.map(a => (typeof a === 'object' ? JSON.stringify(a) : a)).join(' ');
  global.liveLogs.push(`[${new Date().toISOString()}] [${type}] ${msg}`);
  if (global.liveLogs.length > 500) global.liveLogs.shift();
}

console.log = function(...args) {
  captureLog('INFO', args);
  originalLog.apply(console, args);
};
console.error = function(...args) {
  captureLog('ERROR', args);
  originalError.apply(console, args);
};
// --------------------------------

const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const bot = require('./bots/telegram.bot');
const { generateContractPDF } = require('./services/pdf.services');
const { sendSignedContractEmail, sendDraftEmail } = require('./services/email.services');
const { appendContractToSheet } = require('./services/appsScript.services');
const { getFrontendUrl } = require('./services/frontendUrl.service');
const { generateInvoicePDF } = require('./services/invoice.services');
const { verifyJWT, requireContractOwner } = require('./middleware/auth.middleware');

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

// Swagger API Documentation
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger_output.json');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const { initTelegramDns } = require('./services/telegramDns.service');

// Launch the Telegram Bot
(async () => {
  try {
    const activeIp = await initTelegramDns();
    console.log(`🤖 Connecting to Telegram API (resolved IP: ${activeIp})...`);
    await bot.telegram.deleteWebhook({ drop_pending_updates: false });
    bot.launch();
    console.log('🤖 Telegram bot is UP and ready for manual entry');
  } catch (err) {
    console.error('❌ Telegram bot launch error:', err.message);
  }
})();

const safeStopBot = (signal) => {
  try {
    bot.stop(signal);
  } catch (err) {
    // Ignore error if bot wasn't running
  }
};

process.once('SIGINT', () => safeStopBot('SIGINT'));
process.once('SIGTERM', () => safeStopBot('SIGTERM'));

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
      .select('status, payment_ref_number, employer_email, contractor_email, employer_name, contractor_name')
      .eq('id', contractId)
      .single();

    if (error || !data) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    // Determine which party is the creator and which is the expected signer
    // The creator's telegram_id is stored in payment_ref_number
    // We need to figure out if creator was employer or contractor
    const { data: creatorUser } = await supabase
      .from('users')
      .select('email, role')
      .eq('telegram_id', data.payment_ref_number)
      .single();

    const creatorEmail = creatorUser?.email || null;
    const creatorRole = creatorUser?.role || null;
    
    // The expected signer is the OTHER party (not the creator)
    let expectedSignerEmail = null;
    let expectedSignerName = null;
    if (creatorRole === 'employer') {
      expectedSignerEmail = data.contractor_email;
      expectedSignerName = data.contractor_name;
    } else {
      expectedSignerEmail = data.employer_email;
      expectedSignerName = data.employer_name;
    }

    res.json({ 
      status: data.status, 
      creator_id: data.payment_ref_number,
      creator_email: creatorEmail,
      expected_signer_email: expectedSignerEmail,
      expected_signer_name: expectedSignerName
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint to fetch user profile
app.get('/api/profile/:id', async (req, res) => {
  const telegramId = req.params.id;
  if (!telegramId) return res.status(400).json({ error: 'Missing telegram ID' });

  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('telegram_id', telegramId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    res.json({ profile: data || null });
  } catch (error) {
    console.error('Error fetching profile:', error);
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
      // Use a direct reliable test GIF for tutorial
      const defaultGif = 'https://media3.giphy.com/media/3oKIPnAiaMCws8nruo/giphy.gif';
      const gifUrl = process.env.TUTORIAL_GIF_URL || defaultGif;
      
      // 1. Send success message & google sheet tip
      await bot.telegram.sendMessage(
        telegram_id,
        `✍️ <b>Signature Saved!</b>\n\n` +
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

// Endpoint to save profile from Web App
app.post('/api/save-profile-webapp', async (req, res) => {
  const { 
    telegram_id, role, full_name, address, vat_id, email, phone, 
    country_name, default_currency, default_service,
    tax_rate, fixed_tax_amount, income_tax_rate
  } = req.body;

  if (!telegram_id || !full_name) {
    return res.status(400).json({ error: 'Missing information' });
  }

  try {
    const dbData = { 
      telegram_id, role, full_name, address, vat_id, email, phone, 
      country_name, default_currency, default_service,
      tax_rate: tax_rate || 0,
      fixed_tax_amount: fixed_tax_amount || 0,
      income_tax_rate: income_tax_rate || 0
    };

    const { error } = await supabase
      .from('users')
      .upsert([dbData], { onConflict: 'telegram_id' });

    if (error) throw error;

    // Trigger the telegram notification to draw signature if no signature exists
    const { data: user } = await supabase.from('users').select('signature').eq('telegram_id', telegram_id).single();
    
    if (!user?.signature) {
      const frontendUrl = getFrontendUrl();
      const sigLink = `${frontendUrl}/?profile_id=${telegram_id}`;
      
      await bot.telegram.sendMessage(
        telegram_id,
        `✅ Profile saved successfully!\n\n` +
        `To make your contracts legally binding, please draw your digital signature once:\n\n` +
        `🔗 <a href="${sigLink}"><b>Draw Your Signature</b></a>\n\n` +
        `Once you've signed, you never have to do this again! Type /new_contract to begin.`,
        { parse_mode: 'HTML' }
      ).catch(err => console.error('Error sending sig message:', err));
    } else {
      await bot.telegram.sendMessage(
        telegram_id,
        `✅ Profile updated successfully! Type /new_contract to begin.`,
        { parse_mode: 'HTML' }
      ).catch(err => console.error('Error sending profile update message:', err));
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error saving profile webapp:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint to create contract from Web App
app.post('/api/create-contract-webapp', async (req, res) => {
  const { 
    telegram_id, other_name, other_address, other_vat, other_email, other_phone,
    total_amount, deposit_amount, service_description, currency, country_name
  } = req.body;

  if (!telegram_id || !other_name || !total_amount) {
    return res.status(400).json({ error: 'Missing information' });
  }

  try {
    const { data: user, error: userError } = await supabase.from('users').select('*').eq('telegram_id', telegram_id).single();
    
    if (userError || !user) {
      return res.status(400).json({ error: 'User profile not found' });
    }

    const tAmount = Number(total_amount);
    const dAmount = Number(deposit_amount);
    const rAmount = tAmount - dAmount;

    let dbPayload = {
      total_amount: tAmount,
      deposit_amount: dAmount,
      remaining_amount: rAmount,
      service_description,
      currency,
      country_name,
      status: 'Pending',
      payment_ref_number: String(telegram_id),
      applied_template: user.custom_template || null
    };

    if (user.role === 'employer') {
      dbPayload.employer_name = user.full_name;
      dbPayload.employer_address = user.address;
      dbPayload.employer_vat_id = user.vat_id;
      dbPayload.employer_email = user.email;
      dbPayload.employer_phone = user.phone;
      dbPayload.employer_signature = user.signature || null;
      
      dbPayload.contractor_name = other_name;
      dbPayload.contractor_address = other_address;
      dbPayload.contractor_vat_id = other_vat;
      dbPayload.contractor_email = other_email;
      dbPayload.contractor_phone = other_phone;
    } else {
      dbPayload.contractor_name = user.full_name;
      dbPayload.contractor_address = user.address;
      dbPayload.contractor_vat_id = user.vat_id;
      dbPayload.contractor_email = user.email;
      dbPayload.contractor_phone = user.phone;
      dbPayload.contractor_signature = user.signature || null;
      
      dbPayload.employer_name = other_name;
      dbPayload.employer_address = other_address;
      dbPayload.employer_vat_id = other_vat;
      dbPayload.employer_email = other_email;
      dbPayload.employer_phone = other_phone;
    }

    const { data: savedData, error: dbError } = await supabase.from('contracts').insert([dbPayload]).select();

    if (dbError) throw dbError;

    const contractId = savedData && savedData[0] ? savedData[0].id : null;
    let pdfBase64 = null;
    
    const formatCurrency = (num, currencyCode = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(num));

    try {
      const pdfBuffer = await generateContractPDF(dbPayload);
      pdfBase64 = pdfBuffer.toString('base64');
      await bot.telegram.sendDocument(
        telegram_id,
        { source: pdfBuffer, filename: `Contract_${dbPayload.employer_name.replace(/\s+/g, '_')}.pdf` },
        { caption: `📄 Your contract draft is ready!\n\nEmployer: ${dbPayload.employer_name}\nContractor: ${dbPayload.contractor_name}\nTotal Amount: ${formatCurrency(tAmount, currency)}\nRemaining Amount: ${formatCurrency(rAmount, currency)}` }
      );
    } catch (pdfError) {
      console.error('PDF Error in webapp:', pdfError);
      await bot.telegram.sendMessage(telegram_id, `⚠️ Database saved but PDF failed: ${pdfError.message}`);
    }

    const frontendUrl = getFrontendUrl();
    const magicLink = `${frontendUrl}/?id=${contractId}`; 

    await bot.telegram.sendMessage(
      telegram_id,
      `✅ Contract creation completed!\n\n` +
      `🔗 <a href="${magicLink}"><b>Open Signature Page</b></a>\n\n` +
      `Forward this link to the other party to sign.\n` +
      `Raw link:\n<code>${magicLink}</code>`,
      { parse_mode: 'HTML' }
    );

    // Send draft email
    sendDraftEmail({
      magicLink: magicLink,
      employer: { name: dbPayload.employer_name, email: dbPayload.employer_email, phone: dbPayload.employer_phone },
      contractor: { name: dbPayload.contractor_name, email: dbPayload.contractor_email, phone: dbPayload.contractor_phone },
      amount: dbPayload.total_amount
    }).catch(console.error);

    // Sync Draft to Google Sheets
    if (user.google_sheet_url) {
      const today = new Date().toISOString().split('T')[0];
      appendContractToSheet(user.google_sheet_url, [
        today,
        'Draft 📝',
        dbPayload.employer_name,
        dbPayload.employer_email || 'N/A',
        dbPayload.total_amount.toString(),
        magicLink
      ], pdfBase64).catch(console.error);
    }

    res.json({ success: true, contractId });
  } catch (error) {
    console.error('Error creating contract webapp:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// درگاه دریافت امضا و بروزرسانی قرارداد
app.post('/api/sign-contract', async (req, res) => {
  const { contractId, signature, securityLog, signerEmail } = req.body;

  if (!contractId || !signature) {
    return res.status(400).json({ error: 'اطلاعات ناقص است' });
  }

  if (!signerEmail) {
    return res.status(400).json({ error: 'Email verification is required to sign.' });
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

    // SAFEGUARD: Verify signer identity via email
    // 1. Check if signer email matches the creator's email (self-sign attempt)
    const { data: creatorProfile } = await supabase
      .from('users')
      .select('email, role')
      .eq('telegram_id', contractData.payment_ref_number)
      .single();

    if (creatorProfile && signerEmail.toLowerCase().trim() === creatorProfile.email.toLowerCase().trim()) {
      console.log(`[GUARD] Creator ${contractData.payment_ref_number} tried to self-sign contract ${contractId} using email ${signerEmail}. Blocked.`);
      return res.status(403).json({ 
        error: 'self_sign_blocked',
        message: 'This email belongs to the contract creator. You cannot sign your own contract.' 
      });
    }

    // 2. Verify the signer email matches the expected other party on the contract
    let expectedSignerEmail = null;
    if (creatorProfile?.role === 'employer') {
      expectedSignerEmail = contractData.contractor_email;
    } else {
      expectedSignerEmail = contractData.employer_email;
    }

    if (expectedSignerEmail && signerEmail.toLowerCase().trim() !== expectedSignerEmail.toLowerCase().trim()) {
      console.log(`[GUARD] Email mismatch on contract ${contractId}. Expected: ${expectedSignerEmail}, Got: ${signerEmail}`);
      return res.status(403).json({ 
        error: 'email_mismatch',
        message: 'The email you entered does not match the expected signer for this contract.' 
      });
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
          caption: `🎉 Congratulations! Contract signed.\n\nEmployer: ${contractData.employer_name}\nContractor: ${contractData.contractor_name}\nRegistered IP: ${securityLog ? securityLog.ip : 'Unknown'}\nStatus: Finalized ✅`,
          reply_markup: {
            inline_keyboard: [
              [{ text: '🧾 Generate Invoice', callback_data: `generate_invoice_${contractId}` }]
            ]
          }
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

// ==========================================
// 🚀 DASHBOARD API ROUTES (Protected by JWT)
// ==========================================

// Helper to get or create a real GoTrue session
async function getOrCreateGoTrueSession(telegramId, fullName) {
  const email = `telegram_${telegramId}@fastcontract.xyz`;
  const password = crypto.createHmac('sha256', process.env.TELEGRAM_BOT_TOKEN).update(telegramId.toString()).digest('hex');

  // 1. Try to sign in via GoTrue
  let { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (signInError) {
    // 2. If it fails, they don't exist in GoTrue yet. Create them using Admin API
    const adminSupabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY);
    const { data: createdUser, error: createError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { telegram_id: telegramId }
    });

    if (createError) throw createError;

    // 3. Sign in again to get the session
    const { data: retrySignInData, error: retrySignInError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (retrySignInError) throw retrySignInError;
    signInData = retrySignInData;
  }

  const authSession = signInData.session;
  const uid = authSession.user.id;

  // 4. Ensure they exist in our public 'users' table and mapped to the GoTrue UUID
  let { data: dbUser } = await supabase.from('users').select('*').eq('telegram_id', telegramId).single();
  
  if (!dbUser) {
    await supabase.from('users').insert([{
      telegram_id: telegramId,
      supabase_uid: uid,
      full_name: fullName || 'Telegram User',
      role: 'employer',
      email: email
    }]);
  } else if (dbUser.supabase_uid !== uid) {
    await supabase.from('users').update({ supabase_uid: uid }).eq('telegram_id', telegramId);
  }

  return authSession;
}

// 0. Authentication (Telegram Mini App Seamless Login)
app.post('/api/auth/telegram-mini-app', async (req, res) => {
  try {
    const { initData } = req.body;
    if (!initData) return res.status(400).json({ error: 'Missing initData' });

    // Parse initData
    const urlParams = new URLSearchParams(initData);
    const hash = urlParams.get('hash');
    urlParams.delete('hash');

    // Sort parameters alphabetically
    const keys = Array.from(urlParams.keys()).sort();
    const dataCheckString = keys.map(k => `${k}=${urlParams.get(k)}`).join('\n');

    // Verify hash
    const secretKey = crypto.createHmac('sha256', 'WebAppData').update(process.env.TELEGRAM_BOT_TOKEN).digest();
    const computedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

    if (computedHash !== hash) {
      return res.status(403).json({ error: 'Invalid hash' });
    }

    // Extract user data
    const userStr = urlParams.get('user');
    if (!userStr) return res.status(400).json({ error: 'No user data' });
    const tgUser = JSON.parse(userStr);
    const telegramId = tgUser.id;
    const fullName = `${tgUser.first_name || ''} ${tgUser.last_name || ''}`.trim();

    const authSession = await getOrCreateGoTrueSession(telegramId, fullName);

    res.json({
      success: true,
      session: authSession
    });

  } catch (error) {
    console.error('Telegram Auth Error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// 0.5 Authentication (Magic Link for External Browser)
app.post('/api/auth/magic-login', async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) return res.status(400).json({ error: 'Missing token' });

    const jwtSecret = process.env.SUPABASE_JWT_SECRET || process.env.SUPABASE_KEY;
    
    // Verify the short-lived JWT generated by the Telegram Bot
    let decoded;
    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch (err) {
      return res.status(401).json({ error: 'Invalid or expired magic link' });
    }

    const telegramId = decoded.telegram_id;
    if (!telegramId) return res.status(400).json({ error: 'Invalid token payload' });

    const authSession = await getOrCreateGoTrueSession(telegramId, 'Telegram User');

    res.json({
      success: true,
      session: authSession
    });

  } catch (error) {
    console.error('Magic Login Error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// 1. Profile & Settings
app.post('/api/dashboard/save-profile', verifyJWT, async (req, res) => {
  const { full_name, email, phone, address, vat_id, default_currency, google_sheet_url } = req.body;
  try {
    const { data, error } = await supabase
      .from('users')
      .update({ full_name, email, phone, address, vat_id, default_currency, google_sheet_url })
      .eq('telegram_id', req.user.telegram_id)
      .select();
    if (error) throw error;
    res.json({ success: true, user: data[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save profile' });
  }
});

app.post('/api/dashboard/save-signature', verifyJWT, async (req, res) => {
  const { signature } = req.body;
  try {
    const { data, error } = await supabase
      .from('users')
      .update({ signature })
      .eq('telegram_id', req.user.telegram_id)
      .select();
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save signature' });
  }
});

// 2. Contract Generation
app.post('/api/dashboard/create-contract', verifyJWT, async (req, res) => {
  try {
    const payload = req.body;
    
    // Merge authenticated user data as employer if missing
    payload.employer_name = payload.employer_name || req.user.full_name;
    payload.payment_ref_number = req.user.telegram_id;
    payload.status = 'Pending';
    
    const { data, error } = await supabase
      .from('contracts')
      .insert([payload])
      .select()
      .single();

    if (error) throw error;

    const frontendUrl = getFrontendUrl();
    const magicLink = `${frontendUrl}/sign/${data.id}`;
    
    // Sync to Google Sheets if configured
    if (req.user.google_sheet_url) {
      const today = new Date().toISOString().split('T')[0];
      appendContractToSheet(req.user.google_sheet_url, [
        today,
        'Draft 📝',
        data.employer_name,
        data.employer_email || 'N/A',
        data.total_amount.toString(),
        magicLink
      ]).catch(console.error);
    }

    res.json({ success: true, contractId: data.id, magicLink });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create contract' });
  }
});

// 3. Invoices
app.post('/api/dashboard/generate-invoice/:id', verifyJWT, requireContractOwner, async (req, res) => {
  try {
    const contract = req.contract; // Attached by requireContractOwner

    // Check if invoice already exists
    let { data: invoiceRecord } = await supabase
      .from('invoices')
      .select('*')
      .eq('contract_id', contract.id)
      .single();

    if (!invoiceRecord) {
      const { data: newInvoice, error: insertError } = await supabase
        .from('invoices')
        .insert([{ 
          contract_id: contract.id,
          invoice_number: `INV-${contract.id.substring(0, 8).toUpperCase()}`
        }])
        .select()
        .single();
        
      if (insertError) throw insertError;
      invoiceRecord = newInvoice;
    }

    // PDF logic can trigger here, but usually for REST APIs, you return a download link or buffer.
    // We'll return the invoice record and let the frontend call GET /get-invoice-pdf
    res.json({ success: true, invoice: invoiceRecord });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate invoice' });
  }
});

app.get('/api/dashboard/get-invoice-pdf/:id', verifyJWT, async (req, res) => {
  try {
    // Validate ownership via contract
    const { data: invoice, error: invError } = await supabase
      .from('invoices')
      .select('*, contracts(*)')
      .eq('id', req.params.id)
      .single();

    if (invError || !invoice) return res.status(404).json({ error: 'Invoice not found' });
    
    const creatorId = invoice.contracts.payment_ref_number || invoice.contracts.seller_chat_id;
    if (creatorId.toString() !== req.user.telegram_id.toString()) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const pdfBuffer = await generateInvoicePDF(invoice.contracts, invoice);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${invoice.invoice_number}.pdf`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve invoice PDF' });
  }
});

app.get('/api/dashboard/get-pdf/:id', verifyJWT, requireContractOwner, async (req, res) => {
  try {
    const pdfBuffer = await generateContractPDF(req.contract);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Contract_${req.contract.id}.pdf`);
    res.send(pdfBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate contract PDF' });
  }
});

// ==========================================
// 🌍 PUBLIC API ROUTES (For Signers)
// ==========================================

// Get contract basic details (mirrors existing /api/contract/:id/status but formalized for public)
app.get('/api/public/contract/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('contracts').select('*').eq('id', id).single();
    if (error || !data) return res.status(404).json({ error: 'Contract not found' });
    
    // Only return safe fields
    res.json({
      status: data.status,
      employer_name: data.employer_name,
      contractor_name: data.contractor_name,
      expected_signer_email: data.contractor_email,
      creator_email: data.employer_email,
      total_amount: data.total_amount,
      deposit_amount: data.deposit_amount,
      remaining_amount: data.remaining_amount,
      service_description: data.service_description,
      currency: data.currency
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify Email
app.post('/api/public/verify-email/:id', async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;
  
  if (!email) return res.status(400).json({ error: 'Email is required' });

  try {
    const { data, error } = await supabase.from('contracts').select('contractor_email, employer_email').eq('id', id).single();
    if (error || !data) return res.status(404).json({ error: 'Contract not found' });

    if (email.toLowerCase().trim() === data.employer_email?.toLowerCase().trim()) {
      return res.status(403).json({ error: 'Creator cannot sign their own contract.' });
    }

    if (email.toLowerCase().trim() !== data.contractor_email?.toLowerCase().trim()) {
      return res.status(401).json({ error: 'Unauthorized email.' });
    }

    res.json({ success: true, message: 'Email verified' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Existing /api/sign-contract works fine, but we can map it to the requested public route
app.post('/api/public/sign-contract/:id', async (req, res) => {
  // Pass to existing logic or implement similar logic. For safety, we can just internally redirect or copy the robust logic.
  // We'll redirect to the existing secure logic.
  req.body.contractId = req.params.id; // Map parameter to body for existing route
  req.url = '/api/sign-contract';
  app._router.handle(req, res);
});


const PORT = process.env.PORT || 3000;
if (require.main === module) {
// --- ADMIN ENDPOINT ---
app.get('/api/admin/logs', (req, res) => {
  const adminSecret = process.env.ADMIN_LOGS_SECRET;
  if (!adminSecret || req.query.secret !== adminSecret) return res.status(403).send('Forbidden');
  res.json({ logs: global.liveLogs });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}

module.exports = app;