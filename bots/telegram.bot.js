const { Telegraf, Scenes, session } = require('telegraf');
const { createClient } = require('@supabase/supabase-js');
const { generateContractPDF } = require('../services/pdf.services');

// Helpers
const isValidString = (str) => typeof str === 'string' && str.trim().length >= 3;
const formatCurrency = (num) => Number(num).toLocaleString('en-US');

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Define the Full Manual Contract Wizard
const contractWizard = new Scenes.WizardScene(
  'MANUAL_CONTRACT_WIZARD',
  
  // Step 1: Welcome & Employer Name
  (ctx) => {
    ctx.reply('📝 Manual Contract Creator Started.\n\n1️⃣ Please enter the Employer\'s Full Name (نام و نام خانوادگی کارفرما):');
    ctx.wizard.state.contractData = {}; // Initialize empty memory
    return ctx.wizard.next();
  },
  
  // Step 2: Save Employer Name -> Ask Employer National ID
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) {
      ctx.reply('❌ نام معتبر نیست! لطفاً حداقل ۳ حرف وارد کنید:');
      return;
    }
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.employer_name = ctx.message.text.trim();
    ctx.reply('2️⃣ Enter the Employer\'s National ID (کد ملی کارفرما):');
    return ctx.wizard.next();
  },

  // Step 3: Save Employer ID -> Ask Contractor Name
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) {
      ctx.reply('❌ کد ملی معتبر نیست! لطفاً دوباره وارد کنید (حداقل ۳ رقم):');
      return;
    }
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.employer_national_id = ctx.message.text.trim();
    ctx.reply('3️⃣ Enter the Contractor\'s Full Name (نام و نام خانوادگی پیمانکار):');
    return ctx.wizard.next();
  },

  // Step 4: Save Contractor Name -> Ask Contractor National ID
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) {
      ctx.reply('❌ نام معتبر نیست! لطفاً حداقل ۳ حرف وارد کنید:');
      return;
    }
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.contractor_name = ctx.message.text.trim();
    ctx.reply('4️⃣ Enter the Contractor\'s National ID (کد ملی پیمانکار):');
    return ctx.wizard.next();
  },
  
  // Step 5: Save Contractor ID -> Ask Total Amount
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) {
      ctx.reply('❌ کد ملی معتبر نیست! لطفاً دوباره وارد کنید (حداقل ۳ رقم):');
      return;
    }
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.contractor_national_id = ctx.message.text.trim();
    ctx.reply('5️⃣ Enter the Total Contract Amount in numbers (مبلغ کل قرارداد به ریال/تومان):');
    return ctx.wizard.next();
  },

  // Step 6: Save Total Amount -> Ask Deposit Amount
  (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    const amountStr = ctx.message.text.replace(/,/g, ''); // Remove commas if typed
    const amount = Number(amountStr);
    
    if (isNaN(amount) || amount <= 0) {
      ctx.reply('❌ لطفاً فقط عدد معتبر وارد کنید. مبلغ کل قرارداد را دوباره بفرستید:');
      return;
    }

    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.total_amount = amount;
    
    ctx.reply(`✅ مبلغ کل: ${formatCurrency(amount)}\n\n6️⃣ Enter the Deposit Amount paid (مبلغ ودیعه پرداختی):`);
    return ctx.wizard.next();
  },

// Step 7: Save Deposit, Calculate Remaining, Save to Supabase, Create PDF, Leave
  async (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    const depositStr = ctx.message.text.replace(/,/g, '');
    const depositAmount = Number(depositStr);
    
    if (isNaN(depositAmount) || depositAmount < 0) {
      ctx.reply('❌ لطفاً فقط عدد معتبر وارد کنید. مبلغ ودیعه را دوباره بفرستید:');
      return;
    }

    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    const totalAmount = ctx.wizard.state.contractData.total_amount;
    
    if (depositAmount > totalAmount) {
      ctx.reply(`❌ مبلغ ودیعه (${formatCurrency(depositAmount)}) نمی‌تواند از مبلغ کل (${formatCurrency(totalAmount)}) بیشتر باشد! لطفاً ودیعه را دوباره وارد کنید:`);
      return;
    }

    ctx.wizard.state.contractData.deposit_amount = depositAmount;
    ctx.wizard.state.contractData.remaining_amount = totalAmount - depositAmount;

    const data = ctx.wizard.state.contractData;

    const loadingMsg = await ctx.reply('⏳ در حال اتصال به دیتابیس و ذخیره قرارداد...');

    // 1. Insert data into Supabase
    const { data: savedData, error } = await supabase
      .from('contracts')
      .insert([{
        employer_name: data.employer_name,
        employer_national_id: data.employer_national_id,
        contractor_name: data.contractor_name,
        contractor_national_id: data.contractor_national_id,
        total_amount: data.total_amount,
        deposit_amount: data.deposit_amount,
        remaining_amount: data.remaining_amount,
        status: 'Pending',
        payment_ref_number: String(ctx.chat.id)
      }])
      .select();

    if (error) {
      console.error('Supabase Error:', error);
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '❌ خطایی در ذخیره دیتابیس رخ داد. عملیات لغو شد.');
      return ctx.scene.leave();
    } 

    const contractId = savedData && savedData[0] ? savedData[0].id : null;
    if (!contractId) {
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '❌ قرارداد ذخیره شد اما آیدی دریافت نشد!');
      return ctx.scene.leave();
    }

    await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '✅ قرارداد در دیتابیس ذخیره شد!\n🖨️ در حال تولید نسخه PDF قرارداد...');

    // 2. Generate PDF using our new service
    try {
      const pdfBuffer = await generateContractPDF(data);
      
      // 3. Send the PDF file directly in Telegram
      await ctx.replyWithDocument(
        { 
          source: pdfBuffer, 
          filename: `Contract_${data.employer_national_id || 'manual'}.pdf` 
        },
        { 
          caption: `📄 پیش‌نویس قرارداد شما آماده شد!\n\nکارفرما: ${data.employer_name}\nپیمانکار: ${data.contractor_name}\nمبلغ کل: ${formatCurrency(data.total_amount)}\nمبلغ ودیعه: ${formatCurrency(data.deposit_amount)}\nمبلغ باقیمانده: ${formatCurrency(data.remaining_amount)}` 
        }
      );
      // Delete the loading message
      await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});
    } catch (pdfError) {
      console.error('PDF Generation/Sending Error:', pdfError);
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, `⚠️ دیتابیس ذخیره شد اما خطایی در تولید PDF رخ داد:\n${pdfError.message}`);
    }

    // لینک مینیاپلیکیشن (Next.js) همراه با آیدی قرارداد
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const magicLink = `${frontendUrl}/?id=${contractId}`; 

    await ctx.reply(
      `✅ مراحل ساخت تکمیل شد!\n\n` +
      `🔗 <a href="${magicLink}"><b>ورود به صفحه امضای قرارداد</b></a>\n\n` +
      `برای ارسال به مشتری، متن یا لینک بالا را فوروارد کنید.\n` +
      `لینک خام:\n<code>${magicLink}</code>`,
      { parse_mode: 'HTML' }
    );

    // Exit the wizard
    return ctx.scene.leave(); 
  }
);

// Initialize Bot and apply middlewares
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const stage = new Scenes.Stage([contractWizard]);

bot.use(session()); 

// Global middleware for commands before passing to scenes
bot.use(async (ctx, next) => {
  if (ctx.message && ctx.message.text) {
    const text = ctx.message.text.trim();
    if (text === '/cancel') {
      await ctx.reply('❌ عملیات لغو شد. برای شروع مجدد /new_contract را انتخاب کنید.');
      if (ctx.scene) ctx.scene.leave();
      return;
    }
    if (text === '/restart') {
      await ctx.reply('🔄 عملیات مجدداً شروع شد...');
      if (ctx.scene) ctx.scene.leave();
      if (ctx.scene) ctx.scene.enter('MANUAL_CONTRACT_WIZARD');
      return;
    }
  }
  return next();
});

bot.use(stage.middleware());

// Set bot commands menu
bot.telegram.setMyCommands([
  { command: 'start', description: 'شروع ربات' },
  { command: 'new_contract', description: 'ساخت قرارداد جدید' },
  { command: 'cancel', description: 'لغو عملیات فعلی' },
  { command: 'restart', description: 'شروع مجدد فرم' }
]).catch(console.error);

// Trigger the wizard
bot.command('new_contract', (ctx) => {
  ctx.scene.enter('MANUAL_CONTRACT_WIZARD');
});

bot.start((ctx) => {
  if (ctx.scene) ctx.scene.leave();
  ctx.reply('Welcome! Send /new_contract to start the step-by-step contract builder.');
});

module.exports = bot;