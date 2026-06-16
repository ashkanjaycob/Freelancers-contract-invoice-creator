const { Telegraf, Scenes, session } = require('telegraf');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Define the Wizard Scene for manual contract creation
const contractWizard = new Scenes.WizardScene(
  'MANUAL_CONTRACT_WIZARD',
  
  // Step 1: Ask for Employer Name
  (ctx) => {
    ctx.reply('📝 Welcome to the Manual Contract Creator.\n\n1️⃣ Please enter the Employer\'s Full Name (کارفرما):');
    ctx.wizard.state.contractData = {}; // Initialize empty object to store data
    return ctx.wizard.next();
  },
  
  // Step 2: Save Employer Name, Ask for Contractor Name
  (ctx) => {
    ctx.wizard.state.contractData.employer_name = ctx.message.text;
    ctx.reply('2️⃣ Please enter the Contractor\'s Full Name (پیمانکار):');
    return ctx.wizard.next();
  },
  
  // Step 3: Save Contractor Name, Ask for Total Amount
  (ctx) => {
    ctx.wizard.state.contractData.contractor_name = ctx.message.text;
    ctx.reply('3️⃣ Please enter the Total Contract Amount in numbers (مبلغ کل):');
    return ctx.wizard.next();
  },
  
  // Step 4: Save Amount, Save to Supabase, and Leave Scene
  async (ctx) => {
    ctx.wizard.state.contractData.total_amount = Number(ctx.message.text);
    const data = ctx.wizard.state.contractData;

    await ctx.reply('⏳ Saving contract to Supabase database...');

    // Insert data into Supabase 'contracts' table
    const { error } = await supabase
      .from('contracts')
      .insert([{
        employer_name: data.employer_name,
        contractor_name: data.contractor_name,
        total_amount: data.total_amount,
        status: 'Pending'
      }]);

    if (error) {
      console.error('Supabase Error:', error);
      ctx.reply('❌ Error saving to database. Please check server logs.');
    } else {
      ctx.reply(`✅ Contract saved successfully!\n\n👤 Employer: ${data.employer_name}\n👷 Contractor: ${data.contractor_name}\n💰 Total Amount: ${data.total_amount}\n\nStatus: ⏳ Pending Document Generation`);
    }

    return ctx.scene.leave(); // Exit the wizard
  }
);

// Initialize Bot and apply middlewares
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const stage = new Scenes.Stage([contractWizard]);

bot.use(session()); // Session is required for Wizard memory
bot.use(stage.middleware());

// Trigger the wizard using a specific command
bot.command('new_contract', (ctx) => {
  ctx.scene.enter('MANUAL_CONTRACT_WIZARD');
});

bot.start((ctx) => {
  ctx.reply('Welcome! Send /new_contract to start the step-by-step contract builder.');
});

module.exports = bot;