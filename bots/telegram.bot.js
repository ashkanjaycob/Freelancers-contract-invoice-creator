const { Telegraf, Scenes, session } = require('telegraf');
const { createClient } = require('@supabase/supabase-js');
const { generateContractPDF } = require('../services/pdf.services');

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
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.employer_name = ctx.message.text;
    ctx.reply('2️⃣ Enter the Employer\'s National ID (کد ملی کارفرما):');
    return ctx.wizard.next();
  },

  // Step 3: Save Employer ID -> Ask Contractor Name
  (ctx) => {
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.employer_national_id = ctx.message.text;
    ctx.reply('3️⃣ Enter the Contractor\'s Full Name (نام و نام خانوادگی پیمانکار):');
    return ctx.wizard.next();
  },

  // Step 4: Save Contractor Name -> Ask Contractor National ID
  (ctx) => {
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.contractor_name = ctx.message.text;
    ctx.reply('4️⃣ Enter the Contractor\'s National ID (کد ملی پیمانکار):');
    return ctx.wizard.next();
  },
  
  // Step 5: Save Contractor ID -> Ask Total Amount
  (ctx) => {
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    ctx.wizard.state.contractData.contractor_national_id = ctx.message.text;
    ctx.reply('5️⃣ Enter the Total Contract Amount in numbers (مبلغ کل قرارداد به ریال/تومان):');
    return ctx.wizard.next();
  },

  // Step 6: Save Total Amount -> Ask Deposit Amount
  (ctx) => {
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    // Convert input to a number
    ctx.wizard.state.contractData.total_amount = Number(ctx.message.text);
    
    if (isNaN(ctx.wizard.state.contractData.total_amount)) {
      ctx.reply('❌ Please enter valid numbers only. Type the Total Amount again:');
      return; // Do not go to next step if it's not a number
    }

    ctx.reply('6️⃣ Enter the Deposit Amount paid (مبلغ ودیعه پرداختی):');
    return ctx.wizard.next();
  },

// Step 7: Save Deposit, Calculate Remaining, Save to Supabase, Create PDF, Leave
  async (ctx) => {
    ctx.wizard.state.contractData = ctx.wizard.state.contractData || {};
    const depositAmount = Number(ctx.message.text);
    
    if (isNaN(depositAmount)) {
      ctx.reply('❌ Please enter valid numbers only. Type the Deposit Amount again:');
      return;
    }

    ctx.wizard.state.contractData.deposit_amount = depositAmount;
    ctx.wizard.state.contractData.remaining_amount = ctx.wizard.state.contractData.total_amount - depositAmount;

    const data = ctx.wizard.state.contractData;

    await ctx.reply('⏳ Calculating and saving contract to database...');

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
        payment_ref_number: String(ctx.chat.id) // ذخیره آیدی چت تلگرام فروشنده در این ستون موجود برای جلوگیری از خطای کش دیتابیس
      }])
      .select();

    if (error) {
      console.error('Supabase Error:', error);
      await ctx.reply('❌ Error saving to database.');
      return ctx.scene.leave();
    } 

    const contractId = savedData && savedData[0] ? savedData[0].id : null;
    if (!contractId) {
      await ctx.reply('❌ Database saved, but failed to retrieve Contract ID.');
      return ctx.scene.leave();
    }

    await ctx.reply('✅ Contract saved! 🖨️ Generating official PDF document...');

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
          caption: `📄 قرارداد شما آماده شد!\n\nکارفرما: ${data.employer_name}\nپیمانکار: ${data.contractor_name}` 
        }
      );
    } catch (pdfError) {
      console.error('PDF Generation/Sending Error:', pdfError);
      await ctx.reply(`⚠️ Failed to generate PDF, but database was saved.\nError: ${pdfError.message}`);
    }

    // لینک مینیاپلیکیشن (Next.js) همراه با آیدی قرارداد
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const magicLink = `${frontendUrl}/?id=${contractId}`; 

    await ctx.reply(
      `✅ قرارداد با موفقیت ثبت شد!\n\n` +
      `🔗 <a href="${magicLink}"><b>ورود به صفحه امضای قرارداد</b></a>\n\n` +
      `کپی کردن لینک (با لمس روی آن):\n` +
      `<code>${magicLink}</code>`,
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
bot.use(stage.middleware());

// Trigger the wizard
bot.command('new_contract', (ctx) => {
  ctx.scene.enter('MANUAL_CONTRACT_WIZARD');
});

bot.start((ctx) => {
  ctx.reply('Welcome! Send /new_contract to start the step-by-step contract builder.');
});

module.exports = bot;