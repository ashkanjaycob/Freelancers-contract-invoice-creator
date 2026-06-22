const { Telegraf, Scenes, session, Markup } = require('telegraf');
const { createClient } = require('@supabase/supabase-js');
const { generateContractPDF } = require('../services/pdf.services');
const { sendDraftEmail } = require('../services/email.services');
const { appendContractToSheet } = require('../services/appsScript.services');
const { transcribeAudio, extractContractData } = require('../services/ai.services');

// Helpers
const persistentKeyboard = Markup.keyboard([
  ['📝 New Contract', '🎙️ Voice Contract', '📄 My Contracts'],
  ['⚙️ Settings', '❌ Cancel Action']
]).resize();

const isValidString = (str) => typeof str === 'string' && str.trim().length >= 2;
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const formatCurrency = (num, currencyCode = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(num));

const startLoadingAnimation = async (ctx, text) => {
  const loadingMsg = await ctx.reply(`${text} 🔲🔲🔲🔲🔲`);
  const frames = ['🟩🔲🔲🔲🔲', '🟩🟩🔲🔲🔲', '🟩🟩🟩🔲🔲', '🟩🟩🟩🟩🔲', '🟩🟩🟩🟩🟩'];
  let i = 0;
  const interval = setInterval(() => {
    i = (i + 1) % frames.length;
    ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, `${text}\n${frames[i]}`).catch(() => {});
  }, 1000);
  return { message_id: loadingMsg.message_id, interval };
};

const stopLoadingAnimation = async (ctx, anim) => {
  clearInterval(anim.interval);
  await ctx.telegram.deleteMessage(ctx.chat.id, anim.message_id).catch(() => {});
};

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// ==========================================
// 1. SETUP WIZARD (Profile Settings)
// ==========================================
const setupWizard = new Scenes.WizardScene(
  'SETUP_WIZARD',
  
  // Step 1: Welcome & Ask Role
  (ctx) => {
    ctx.reply(
      '⚙️ Profile Setup\n\nAre you typically the Employer (Client) or the Contractor (Freelancer) in your contracts?',
      Markup.inlineKeyboard([
        [Markup.button.callback('Employer / Client', 'role_employer')],
        [Markup.button.callback('Contractor / Freelancer', 'role_contractor')]
      ])
    );
    ctx.wizard.state.userData = { telegram_id: ctx.chat.id };
    return ctx.wizard.next();
  },

  // Step 2: Save Role -> Ask Name
  async (ctx) => {
    if (ctx.callbackQuery) {
      const role = ctx.callbackQuery.data === 'role_employer' ? 'employer' : 'contractor';
      ctx.wizard.state.userData.role = role;
      await ctx.answerCbQuery();
      ctx.reply('1️⃣ Please enter your Full Name or Company Name:');
      return ctx.wizard.next();
    } else {
      ctx.reply('Please use the buttons to select your role.');
      return;
    }
  },

  // Step 3: Save Name -> Ask Address
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid name. Try again:');
    ctx.wizard.state.userData.full_name = ctx.message.text.trim();
    ctx.reply('2️⃣ Please enter your full physical Address:');
    return ctx.wizard.next();
  },

  // Step 4: Save Address -> Ask VAT
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid address. Try again:');
    ctx.wizard.state.userData.address = ctx.message.text.trim();
    ctx.reply('3️⃣ Please enter your VAT / Tax ID Number (or National ID if N/A):');
    return ctx.wizard.next();
  },

  // Step 5: Save VAT -> Ask Email
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid ID. Try again:');
    ctx.wizard.state.userData.vat_id = ctx.message.text.trim();
    ctx.reply('4️⃣ Please enter your Email Address:');
    return ctx.wizard.next();
  },

  // Step 6: Save Email -> Ask Phone Code
  (ctx) => {
    const emailInput = ctx.message?.text?.trim();
    if (!emailInput || !isValidEmail(emailInput)) return ctx.reply('❌ Invalid email format. Try again:');
    ctx.wizard.state.userData.email = emailInput;
    ctx.reply(
      '5️⃣ Select your phone country code:',
      Markup.inlineKeyboard([
        [Markup.button.callback('🇺🇸 USA (+1)', 'phonecode_+1'), Markup.button.callback('🇬🇧 UK (+44)', 'phonecode_+44')],
        [Markup.button.callback('🇩🇪 GER (+49)', 'phonecode_+49'), Markup.button.callback('🇦🇪 UAE (+971)', 'phonecode_+971')],
        [Markup.button.callback('Other / Manual Type', 'phonecode_manual')]
      ])
    );
    return ctx.wizard.next();
  },

  // Step 6.5: Handle Phone Code -> Ask Phone Number
  async (ctx) => {
    if (ctx.callbackQuery && ctx.callbackQuery.data.startsWith('phonecode_')) {
      const code = ctx.callbackQuery.data.replace('phonecode_', '');
      await ctx.answerCbQuery();
      if (code === 'manual') {
        ctx.wizard.state.userData.phone_prefix = '';
        ctx.reply('Please enter your full phone number including the country code (e.g. +33 612345678):');
      } else {
        ctx.wizard.state.userData.phone_prefix = code;
        ctx.reply(`You selected ${code}. Now enter the rest of your phone number:`);
      }
      return ctx.wizard.next();
    } else {
      ctx.reply('Please use the buttons to select a country code.');
      return;
    }
  },

  // Step 7: Save Phone -> Ask Country
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid phone number. Try again:');
    
    const prefix = ctx.wizard.state.userData.phone_prefix || '';
    let rawPhone = ctx.message.text.trim();
    if (prefix && rawPhone.startsWith(prefix)) {
      rawPhone = rawPhone.substring(prefix.length).trim();
    }
    
    ctx.wizard.state.userData.phone = (prefix + ' ' + rawPhone).trim();
    ctx.reply('6️⃣ What is your Country? (This sets the Governing Law in the contract):');
    return ctx.wizard.next();
  },

  // Step 8: Save Country -> Ask Currency
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid country. Try again:');
    ctx.wizard.state.userData.country_name = ctx.message.text.trim();
    ctx.reply(
      '7️⃣ Select your default Currency:',
      Markup.inlineKeyboard([
        [Markup.button.callback('🇺🇸 USD ($)', 'curr_USD'), Markup.button.callback('🇪🇺 EUR (€)', 'curr_EUR')],
        [Markup.button.callback('🇬🇧 GBP (£)', 'curr_GBP')]
      ])
    );
    return ctx.wizard.next();
  },

  // Step 9: Save Currency -> Ask Job Category
  async (ctx) => {
    if (ctx.callbackQuery) {
      const curr = ctx.callbackQuery.data.replace('curr_', '');
      ctx.wizard.state.userData.default_currency = curr;
      await ctx.answerCbQuery();
      ctx.reply('8️⃣ Enter the general description of services you provide (e.g. "Web Development & Design Services"):');
      return ctx.wizard.next();
    } else {
      ctx.reply('Please use the buttons to select a currency.');
      return;
    }
  },

  // Step 10: Save Job -> Save to DB
  async (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid description. Try again:');
    ctx.wizard.state.userData.default_service = ctx.message.text.trim();
    
    const loadingMsg = await ctx.reply('⏳ Saving your profile...');
    
    // Remove temporary fields before saving to DB
    const dbData = { ...ctx.wizard.state.userData };
    delete dbData.phone_prefix;
    
    const { error } = await supabase
      .from('users')
      .upsert([dbData], { onConflict: 'telegram_id' });

    if (error) {
      console.error('Supabase Setup Error:', error);
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '❌ Error saving profile. Please try /settings again.');
    } else {
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
      const sigLink = `${frontendUrl}/?profile_id=${ctx.chat.id}`;
      
      await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});
      await ctx.reply(
        `✅ Profile saved successfully!\n\n` +
        `To make your contracts legally binding, please draw your permanent digital signature once:\n\n` +
        `🔗 <a href="${sigLink}"><b>Draw Your Signature</b></a>\n\n` +
        `Once you've signed, you never have to do this again! Type /new_contract to begin.`,
        { parse_mode: 'HTML' }
      );
    }
    return ctx.scene.leave();
  }
);

// ==========================================
// 2. DYNAMIC CONTRACT WIZARD
// ==========================================

async function finalizeVoiceContract(ctx) {
  const data = ctx.wizard.state.contractData;
  const user = ctx.wizard.state.user;
  
  let dbPayload = {
    total_amount: data.total_amount,
    deposit_amount: data.deposit_amount,
    remaining_amount: data.total_amount - data.deposit_amount,
    service_description: user.default_service,
    currency: ctx.wizard.state.currency,
    country_name: user.country_name,
    status: 'Pending',
    payment_ref_number: String(ctx.chat.id),
    applied_template: user.custom_template || null
  };

  if (user.role === 'employer') {
    dbPayload.employer_name = user.full_name;
    dbPayload.employer_address = user.address;
    dbPayload.employer_vat_id = user.vat_id;
    dbPayload.employer_email = user.email;
    dbPayload.employer_phone = user.phone;
    dbPayload.employer_signature = user.signature || null;
    
    dbPayload.contractor_name = data.other_name;
    dbPayload.contractor_address = data.other_address;
    dbPayload.contractor_vat_id = data.other_vat;
    dbPayload.contractor_email = data.other_email;
    dbPayload.contractor_phone = data.other_phone;
  } else {
    dbPayload.contractor_name = user.full_name;
    dbPayload.contractor_address = user.address;
    dbPayload.contractor_vat_id = user.vat_id;
    dbPayload.contractor_email = user.email;
    dbPayload.contractor_phone = user.phone;
    dbPayload.contractor_signature = user.signature || null;
    
    dbPayload.employer_name = data.other_name;
    dbPayload.employer_address = data.other_address;
    dbPayload.employer_vat_id = data.other_vat;
    dbPayload.employer_email = data.other_email;
    dbPayload.employer_phone = data.other_phone;
  }

  const anim = await startLoadingAnimation(ctx, '⏳ Generating PDF and saving...');
  const { data: savedData, error } = await supabase.from('contracts').insert([dbPayload]).select();

  if (error) {
    console.error('Supabase Error:', error);
    await stopLoadingAnimation(ctx, anim);
    await ctx.reply('❌ Error saving to database.', persistentKeyboard);
    return ctx.scene.leave();
  }

  const contractId = savedData && savedData[0] ? savedData[0].id : null;
  let pdfBase64 = null;
  try {
    const pdfBuffer = await generateContractPDF(dbPayload);
    pdfBase64 = pdfBuffer.toString('base64');
    await stopLoadingAnimation(ctx, anim);
    await ctx.replyWithDocument(
      { source: pdfBuffer, filename: `Contract_${dbPayload.employer_name.replace(/\s+/g, '_')}.pdf` },
      { 
        caption: `✅ Contract Draft Generated Successfully!\n\nID: <code>${contractId}</code>\nShare the link below with the other party to sign.`,
        parse_mode: 'HTML',
        ...persistentKeyboard
      }
    );
  } catch (pdfError) {
    console.error('PDF Error:', pdfError);
    await stopLoadingAnimation(ctx, anim);
    await ctx.reply('⚠️ Contract saved, but failed to generate PDF. You can view it in the web dashboard.', persistentKeyboard);
  }

  const magicLink = `https://fast-e-contract-web.onrender.com/sign/${contractId}`;
  await ctx.reply(`🔗 <b>Sign Link:</b>\n${magicLink}`, { parse_mode: 'HTML' });

  // Sync Draft to Google Sheets and Drive if connected
  if (user.google_sheet_url) {
    const today = new Date().toISOString().split('T')[0];
    appendContractToSheet(user.google_sheet_url, [
      today,
      'Draft ⏳',
      data.other_name,
      data.other_email || 'N/A',
      data.total_amount.toString(),
      magicLink
    ], pdfBase64).catch(console.error);
  }

  return ctx.scene.leave();
}

function showVoiceConfirmation(ctx, isUpdate = false) {
  const data = ctx.wizard.state.contractData;
  const curr = ctx.wizard.state.currency;
  const text = `🎙️ <b>Voice Contract Draft</b>

👤 Target: ${data.other_name}
📍 Address: ${data.other_address}
🪪 VAT: ${data.other_vat}
📧 Email: ${data.other_email}
📞 Phone: ${data.other_phone}
💰 Total: ${data.total_amount} ${curr}
💸 Deposit: ${data.deposit_amount} ${curr}`;

  const markup = Markup.inlineKeyboard([
    [Markup.button.callback('✅ Confirm & Create', 'voice_confirm')],
    [Markup.button.callback('💱 Change Currency', 'voice_currency')],
    [Markup.button.callback('❌ Cancel', 'voice_cancel')]
  ]);

  if (isUpdate) {
    ctx.reply(text, { parse_mode: 'HTML', ...markup });
  } else {
    ctx.reply(text, { parse_mode: 'HTML', ...markup });
    ctx.wizard.next(); // Wait for callback
  }
}

const voiceContractWizard = new Scenes.WizardScene(
  'VOICE_CONTRACT_WIZARD',
  // Step 1: Entry point, determines what's missing
  async (ctx) => {
    const requiredFields = [
      { key: 'other_name', prompt: 'the other party\'s Full Name' },
      { key: 'other_address', prompt: 'the other party\'s Full Address' },
      { key: 'other_vat', prompt: 'the other party\'s VAT / Tax ID Number' },
      { key: 'other_email', prompt: 'the other party\'s Email Address' },
      { key: 'other_phone', prompt: 'the other party\'s Phone Number' },
      { key: 'total_amount', prompt: 'the Total Contract Amount (in numbers)' },
      { key: 'deposit_amount', prompt: 'the Deposit Amount paid upfront' }
    ];
    
    ctx.wizard.state.currency = 'USD'; // default
    ctx.wizard.state.contractData = ctx.scene.state.contractData || {};
    ctx.wizard.state.user = ctx.scene.state.user || {};
    
    const missing = requiredFields.filter(f => !ctx.wizard.state.contractData[f.key]);
    ctx.wizard.state.missingFields = missing;
    
    if (missing.length === 0) {
      showVoiceConfirmation(ctx);
      return;
    }
    
    ctx.reply(`I need a bit more info to complete the draft. Please enter ${missing[0].prompt}:`);
    return ctx.wizard.next();
  },
  // Step 2: Loop to handle missing fields
  (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    if (ctx.message.text === '❌ Cancel Action') return ctx.scene.leave();

    const currentMissing = ctx.wizard.state.missingFields[0];
    let val = ctx.message.text.trim();
    
    if (currentMissing.key === 'other_email' && !isValidEmail(val)) {
       return ctx.reply('❌ Invalid email format. Please try again:');
    }
    if ((currentMissing.key === 'total_amount' || currentMissing.key === 'deposit_amount')) {
       val = val.replace(/,/g, '');
       if (isNaN(Number(val))) return ctx.reply('❌ Invalid number. Please try again:');
       val = Number(val);
    }
    
    ctx.wizard.state.contractData[currentMissing.key] = val;
    ctx.wizard.state.missingFields.shift();
    
    if (ctx.wizard.state.missingFields.length === 0) {
      showVoiceConfirmation(ctx);
      return;
    }
    ctx.reply(`Please enter ${ctx.wizard.state.missingFields[0].prompt}:`);
  },
  // Step 3: Wait for Confirmation
  async (ctx) => {
     if (ctx.callbackQuery) {
        const action = ctx.callbackQuery.data;
        await ctx.answerCbQuery().catch(()=>{});
        if (action === 'voice_confirm') {
           return finalizeVoiceContract(ctx);
        } else if (action === 'voice_currency') {
           ctx.reply('Type the new 3-letter currency code (e.g. EUR, GBP, USD):');
           return ctx.wizard.next();
        } else if (action === 'voice_cancel') {
           ctx.reply('❌ Cancelled.', persistentKeyboard);
           return ctx.scene.leave();
        }
     }
  },
  // Step 4: Handle Currency Change
  (ctx) => {
     if (ctx.message && ctx.message.text) {
       if (ctx.message.text === '❌ Cancel Action') return ctx.scene.leave();
       ctx.wizard.state.currency = ctx.message.text.toUpperCase();
       showVoiceConfirmation(ctx, true);
       ctx.wizard.cursor = 2; // Go back to Step 3
     }
  }
);

const contractWizard = new Scenes.WizardScene(
  'CONTRACT_WIZARD',
  
  // Step 1: Load User & Ask Other Party Name
  async (ctx) => {
    const loadingMsg = await ctx.reply('⏳ Loading your profile...');
    const { data: user, error } = await supabase.from('users').select('*').eq('telegram_id', ctx.chat.id).single();
    
    if (error || !user) {
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '⚠️ You must set up your profile first.');
      ctx.scene.leave();
      return ctx.scene.enter('SETUP_WIZARD');
    }

    await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});
    
    ctx.wizard.state.user = user;
    ctx.wizard.state.contractData = {
      service_description: user.default_service,
      currency: user.default_currency,
      country_name: user.country_name,
    };

    const targetParty = user.role === 'employer' ? 'Contractor' : 'Client';
    ctx.wizard.state.targetParty = targetParty;
    
    ctx.reply(`📝 New Contract Started.\n\n[Step 1 of 8] Please enter the ${targetParty}'s Full Name:`, persistentKeyboard);
    return ctx.wizard.next();
  },

  // Step 2: Save Other Name -> Ask Other Address
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid name. Please type a valid name (at least 2 characters) or press "❌ Cancel Action".');
    ctx.wizard.state.contractData.other_name = ctx.message.text.trim();
    ctx.reply(`[Step 2 of 8] Enter the ${ctx.wizard.state.targetParty}'s Full Address:`);
    return ctx.wizard.next();
  },

  // Step 3: Save Other Address -> Ask Other VAT
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid address. Please type a valid address or press "❌ Cancel Action".');
    ctx.wizard.state.contractData.other_address = ctx.message.text.trim();
    ctx.reply(`[Step 3 of 8] Enter the ${ctx.wizard.state.targetParty}'s VAT / Tax ID Number:`);
    return ctx.wizard.next();
  },

  // Step 4: Save Other VAT -> Ask Other Email
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid ID. Please type a valid ID or press "❌ Cancel Action".');
    ctx.wizard.state.contractData.other_vat = ctx.message.text.trim();
    ctx.reply(`[Step 4 of 8] Enter the ${ctx.wizard.state.targetParty}'s Email Address:`);
    return ctx.wizard.next();
  },

  // Step 5: Save Other Email -> Ask Other Phone Code
  (ctx) => {
    const emailInput = ctx.message?.text?.trim();
    if (!emailInput || !isValidEmail(emailInput)) return ctx.reply('❌ Invalid email format. Please provide a valid email (e.g. name@example.com) or press "❌ Cancel Action".');
    ctx.wizard.state.contractData.other_email = emailInput;
    ctx.reply(
      `[Step 5 of 8] Select the ${ctx.wizard.state.targetParty}'s phone country code:`,
      Markup.inlineKeyboard([
        [Markup.button.callback('🇺🇸 USA (+1)', 'phonecode_+1'), Markup.button.callback('🇬🇧 UK (+44)', 'phonecode_+44')],
        [Markup.button.callback('🇩🇪 GER (+49)', 'phonecode_+49'), Markup.button.callback('🇦🇪 UAE (+971)', 'phonecode_+971')],
        [Markup.button.callback('Other / Manual Type', 'phonecode_manual')]
      ])
    );
    return ctx.wizard.next();
  },

  // Step 5.5: Handle Phone Code -> Ask Phone Number
  async (ctx) => {
    if (ctx.callbackQuery && ctx.callbackQuery.data.startsWith('phonecode_')) {
      const code = ctx.callbackQuery.data.replace('phonecode_', '');
      await ctx.answerCbQuery();
      if (code === 'manual') {
        ctx.wizard.state.contractData.other_phone_prefix = '';
        ctx.reply(`[Step 6 of 8] Please enter the ${ctx.wizard.state.targetParty}'s full phone number including the country code:`);
      } else {
        ctx.wizard.state.contractData.other_phone_prefix = code;
        ctx.reply(`[Step 6 of 8] Selected ${code}. Now enter the rest of the ${ctx.wizard.state.targetParty}'s phone number:`);
      }
      return ctx.wizard.next();
    } else {
      ctx.reply('Please use the buttons to select a country code.');
      return;
    }
  },

  // Step 6: Save Other Phone -> Ask Total Amount
  (ctx) => {
    if (!ctx.message || !ctx.message.text || !isValidString(ctx.message.text)) return ctx.reply('❌ Invalid phone number. Please type it again or press "❌ Cancel Action".');
    
    const prefix = ctx.wizard.state.contractData.other_phone_prefix || '';
    let rawPhone = ctx.message.text.trim();
    if (prefix && rawPhone.startsWith(prefix)) {
      rawPhone = rawPhone.substring(prefix.length).trim();
    }
    
    ctx.wizard.state.contractData.other_phone = (prefix + ' ' + rawPhone).trim();
    
    const curr = ctx.wizard.state.user.default_currency;
    ctx.reply(`[Step 7 of 8] Enter the Total Contract Amount (in numbers, ${curr}):`);
    return ctx.wizard.next();
  },

  // Step 7: Save Total Amount -> Ask Deposit
  (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    const amountStr = ctx.message.text.replace(/,/g, '');
    const amount = Number(amountStr);
    
    if (isNaN(amount) || amount <= 0) return ctx.reply('❌ Invalid number. Type the Total Amount again or press "❌ Cancel Action":');

    const curr = ctx.wizard.state.user.default_currency;
    ctx.wizard.state.contractData.total_amount = amount;
    ctx.reply(`✅ Total: ${formatCurrency(amount, curr)}\n\n[Step 8 of 8] Enter the Deposit Amount paid upfront:`);
    return ctx.wizard.next();
  },

  // Step 8: Save Deposit, Insert to DB, Create PDF
  async (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    const depositStr = ctx.message.text.replace(/,/g, '');
    const depositAmount = Number(depositStr);
    
    if (isNaN(depositAmount) || depositAmount < 0) return ctx.reply('❌ Invalid number. Type Deposit again or press "❌ Cancel Action":');

    const totalAmount = ctx.wizard.state.contractData.total_amount;
    const curr = ctx.wizard.state.user.default_currency;

    if (depositAmount > totalAmount) {
      return ctx.reply(`❌ Deposit (${formatCurrency(depositAmount, curr)}) cannot exceed Total (${formatCurrency(totalAmount, curr)}). Try again or press "❌ Cancel Action":`);
    }

    ctx.wizard.state.contractData.deposit_amount = depositAmount;
    ctx.wizard.state.contractData.remaining_amount = totalAmount - depositAmount;

    const data = ctx.wizard.state.contractData;
    const user = ctx.wizard.state.user;

    // Map roles correctly
    let dbPayload = {
      total_amount: data.total_amount,
      deposit_amount: data.deposit_amount,
      remaining_amount: data.remaining_amount,
      service_description: data.service_description,
      currency: data.currency,
      country_name: data.country_name,
      status: 'Pending',
      payment_ref_number: String(ctx.chat.id)
    };

    if (user.role === 'employer') {
      dbPayload.employer_name = user.full_name;
      dbPayload.employer_address = user.address;
      dbPayload.employer_vat_id = user.vat_id;
      dbPayload.employer_email = user.email;
      dbPayload.employer_phone = user.phone;
      dbPayload.employer_signature = user.signature || null;
      
      dbPayload.contractor_name = data.other_name;
      dbPayload.contractor_address = data.other_address;
      dbPayload.contractor_vat_id = data.other_vat;
      dbPayload.contractor_email = data.other_email;
      dbPayload.contractor_phone = data.other_phone;
    } else {
      dbPayload.contractor_name = user.full_name;
      dbPayload.contractor_address = user.address;
      dbPayload.contractor_vat_id = user.vat_id;
      dbPayload.contractor_email = user.email;
      dbPayload.contractor_phone = user.phone;
      dbPayload.contractor_signature = user.signature || null;
      
      dbPayload.employer_name = data.other_name;
      dbPayload.employer_address = data.other_address;
      dbPayload.employer_vat_id = data.other_vat;
      dbPayload.employer_email = data.other_email;
      dbPayload.employer_phone = data.other_phone;
    }

    const anim = await startLoadingAnimation(ctx, '⏳ Generating PDF and saving...');

    dbPayload.applied_template = user.custom_template || null;
    const { data: savedData, error } = await supabase.from('contracts').insert([dbPayload]).select();

    if (error) {
      console.error('Supabase Error:', error);
      await stopLoadingAnimation(ctx, anim);
      await ctx.reply('❌ Error saving to database.', persistentKeyboard);
      return ctx.scene.leave();
    }

    const contractId = savedData && savedData[0] ? savedData[0].id : null;
    let pdfBase64 = null;
    try {
      const pdfBuffer = await generateContractPDF(dbPayload);
      pdfBase64 = pdfBuffer.toString('base64');
      await stopLoadingAnimation(ctx, anim);
      await ctx.replyWithDocument(
        { source: pdfBuffer, filename: `Contract_${dbPayload.employer_name.replace(/\s+/g, '_')}.pdf` },
        { caption: `📄 Your contract draft is ready!\n\nEmployer: ${dbPayload.employer_name}\nContractor: ${dbPayload.contractor_name}\nTotal Amount: ${formatCurrency(data.total_amount, curr)}\nRemaining Amount: ${formatCurrency(data.remaining_amount, curr)}` }
      );
    } catch (pdfError) {
      console.error('PDF Error:', pdfError);
      await stopLoadingAnimation(ctx, anim);
      await ctx.reply(`⚠️ Database saved but PDF failed: ${pdfError.message}`);
    }

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    const magicLink = `${frontendUrl}/?id=${contractId}`; 

    await ctx.reply(
      `✅ Contract creation completed!\n\n` +
      `🔗 <a href="${magicLink}"><b>Open Signature Page</b></a>\n\n` +
      `Forward this link to the other party to sign.\n` +
      `Raw link:\n<code>${magicLink}</code>`,
      { parse_mode: 'HTML' }
    );

    // Send draft email via Nodemailer (Async background task)
    sendDraftEmail({
      magicLink: magicLink,
      employer: { name: dbPayload.employer_name, email: dbPayload.employer_email, phone: dbPayload.employer_phone },
      contractor: { name: dbPayload.contractor_name, email: dbPayload.contractor_email, phone: dbPayload.contractor_phone },
      amount: dbPayload.total_amount
    }).catch(console.error);

    // Sync Draft to Google Sheets and Drive if connected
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

    return ctx.scene.leave(); 
  }
);

// ==========================================
// 3. INITIALIZATION & GLOBAL HANDLERS
// ==========================================
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const connectSheetScene = new Scenes.WizardScene(
  'CONNECT_SHEET_SCENE',
  async (ctx) => {
    await ctx.reply(
      '📊 <b>Connect Google Sheet (Apps Script Method)</b>\n\n' +
      '1. Open your Google Sheet, click <b>Extensions</b> -> <b>Apps Script</b>.\n' +
      '2. Paste the exact code below into the editor.\n' +
      '3. Click <b>Deploy</b> -> <b>New deployment</b>.\n' +
      '4. Set type to <b>Web app</b>, access to <b>Anyone</b>, and click Deploy.\n' +
      '5. Copy the <b>Web app URL</b> it gives you and paste it here!',
      { parse_mode: 'HTML', ...Markup.keyboard([['❌ Cancel Action']]).resize() }
    );
    await ctx.reply(
      `<code>function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheetUrl = "Check Email/Telegram";
    if (data.pdfBase64) {
      var decoded = Utilities.base64Decode(data.pdfBase64);
      var blob = Utilities.newBlob(decoded, 'application/pdf', 'Contract_' + data.clientName.replace(/\\s+/g, '_') + '_' + data.status.substring(0,5) + '.pdf');
      var file = DriveApp.createFile(blob);
      sheetUrl = file.getUrl();
    }
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([data.date, data.status, data.clientName, data.clientEmail, data.amount, sheetUrl, data.link]);
    return ContentService.createTextOutput("Success");
  } catch (error) {
    return ContentService.createTextOutput("Error: " + error.toString());
  }
}</code>`,
      { parse_mode: 'HTML' }
    );
    return ctx.wizard.next();
  },
  async (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    if (ctx.message.text === '❌ Cancel Action') return ctx.scene.leave();

    const url = ctx.message.text;
    if (!url.startsWith('https://script.google.com/')) {
      await ctx.reply('⚠️ Invalid URL! The link must start with https://script.google.com/. Try again or press Cancel.');
      return;
    }

    const { error } = await supabase
      .from('users')
      .update({ google_sheet_url: url })
      .eq('telegram_id', ctx.chat.id);

    if (error) {
      console.error('Failed to update google sheet url:', error);
      await ctx.reply('❌ Failed to save. Please try again later.', persistentKeyboard);
    } else {
      await ctx.reply('✅ Successfully connected! Your drafts and signed contracts will now automatically sync to this sheet.', persistentKeyboard);
    }
    return ctx.scene.leave();
  }
);

const stage = new Scenes.Stage([setupWizard, contractWizard, connectSheetScene, voiceContractWizard]);

bot.use(session()); 

// Custom interceptor to force-quit scenes on commands
bot.use((ctx, next) => {
  const text = ctx.message?.text;
  if (text && (text.startsWith('/') || text === '❌ Cancel Action' || text === '📝 New Contract' || text === '⚙️ Settings' || text === '📄 My Contracts' || text === 'help')) {
    if (ctx.session && ctx.session.__scenes) {
      delete ctx.session.__scenes; // Wipe active scene from session
    }
  }
  return next();
});

bot.use(stage.middleware());

bot.telegram.setMyCommands([
  { command: 'start', description: 'Start the bot' },
  { command: 'new_contract', description: 'Create a new contract' },
  { command: 'my_contracts', description: 'View your contract history' },
  { command: 'custom_template', description: 'Set custom contract text' },
  { command: 'settings', description: 'Edit your profile & settings' },
  { command: 'help', description: 'How to use this bot' },
  { command: 'cancel', description: 'Cancel current operation' }
]).catch(console.error);

bot.command('custom_template', (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
  const webAppUrl = `${frontendUrl}/editor?telegram_id=${ctx.chat.id}`;

  if (webAppUrl.startsWith('https://')) {
    ctx.reply(
      '🎨 <b>WYSIWYG Contract Editor</b>\n\n' +
      'Click the button below to open the visual editor. You can delete sections, make text bold, and customize everything exactly how you want it to appear in your PDFs!\n\n' +
      '<i>Note: Be sure to leave the [Employer], [Contractor], and [Amount] placeholders intact!</i>',
      {
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [[
            { text: '✏️ Open Visual Editor', web_app: { url: webAppUrl } }
          ]]
        }
      }
    );
  } else {
    // Telegram rejects localhost URLs completely in inline buttons (even standard URLs).
    // Send as a plain text link for local testing.
    ctx.reply(
      '🎨 <b>WYSIWYG Contract Editor</b>\n\n' +
      'Click the link below to open the visual editor in your browser:\n\n' +
      `${webAppUrl}\n\n` +
      '<i>Note: Be sure to leave the [Employer], [Contractor], and [Amount] placeholders intact!</i>',
      { parse_mode: 'HTML' }
    );
  }
});

bot.command('cancel', (ctx) => {
  ctx.reply('❌ Operation cancelled.', persistentKeyboard);
});

bot.hears('❌ Cancel Action', (ctx) => {
  ctx.reply('❌ Operation cancelled. You are back at the main menu.', persistentKeyboard);
});

bot.command('help', (ctx) => {
  ctx.reply(
    '🤖 <b>Welcome to Fast-E-Contract Help</b>\n\n' +
    'This bot allows you to easily generate legally binding contracts and sign them digitally.\n\n' +
    '<b>Quick Navigation:</b>\n' +
    '📝 <b>New Contract:</b> Starts a step-by-step wizard to create a new contract.\n' +
    '⚙️ <b>Settings:</b> Edit your default profile, address, and VAT ID so you don\'t have to retype it every time.\n' +
    '📄 <b>My Contracts:</b> View and download past contracts.\n' +
    '🎨 <b>/custom_template:</b> Opens a visual editor to completely customize your contract layout.\n\n' +
    '<i>If you ever get stuck, just press the "❌ Cancel Action" button below!</i>',
    { parse_mode: 'HTML', ...persistentKeyboard }
  );
});


bot.hears('🎙️ Voice Contract', async (ctx) => {
  ctx.reply('🎙️ Please send a voice message with the contract details.\n\nExample: "Create a contract for John Doe, living at 123 Main Street. His VAT is 123, email john@doe.com. Phone +1 555-1234. Total amount 5000 and deposit 1000."');
});

bot.on('voice', async (ctx) => {
  const loadingMsg = await ctx.reply('🎙️ Downloading and transcribing your voice message...');
  try {
    const { data: user, error } = await supabase.from('users').select('*').eq('telegram_id', ctx.chat.id).single();
    if (error || !user) {
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '⚠️ You must set up your profile first.');
      return ctx.scene.enter('SETUP_WIZARD');
    }

    const fileLink = await ctx.telegram.getFileLink(ctx.message.voice.file_id);
    const audioRes = await fetch(fileLink.href);
    const audioBuffer = await audioRes.arrayBuffer();

    await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '🎙️ Extracting contract data using AI...');
    
    const text = await transcribeAudio(Buffer.from(audioBuffer));
    const extractedData = await extractContractData(text);
    
    await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});
    
    // Enter the voice wizard with the extracted data
    ctx.scene.enter('VOICE_CONTRACT_WIZARD', { 
       contractData: extractedData || {},
       user: user
    });
  } catch (error) {
    console.error('Voice Processing Error:', error);
    await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '❌ Error processing voice message: ' + error.message);
  }
});

// Avoid triggering standard text on '🎙️ Voice Contract'

bot.hears('📄 My Contracts', async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  
  const loadingMsg = await ctx.reply('⏳ Fetching your contracts...');
  
  const { data: contracts, error } = await supabase
    .from('contracts')
    .select('id, employer_name, contractor_name, status, created_at')
    .eq('payment_ref_number', String(ctx.chat.id))
    .eq('status', 'Signed')
    .order('created_at', { ascending: false })
    .limit(10);

  await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});

  if (error) {
    console.error('Fetch Contracts Error:', error);
    return ctx.reply('❌ Failed to fetch contracts. Please try again.');
  }

  if (!contracts || contracts.length === 0) {
    return ctx.reply('📭 You don\'t have any contracts yet. Type /new_contract to get started!');
  }

  let message = '📁 <b>Your Recent Contracts</b>\n\n';
  
  contracts.forEach((c, idx) => {
    const date = new Date(c.created_at).toLocaleDateString('en-GB');
    const icon = c.status === 'Signed' ? '✅' : '⏳';
    message += `${idx + 1}. ${icon} <b>${c.employer_name} & ${c.contractor_name}</b>\n   Status: ${c.status} | Date: ${date}\n\n`;
  });

  message += 'Select a contract below to instantly download the PDF:';

  const buttons = contracts.map((c, idx) => {
    return [Markup.button.callback(`📥 Download #${idx + 1}`, `get_pdf_${c.id}`)];
  });

  ctx.reply(message, {
    parse_mode: 'HTML',
    ...Markup.inlineKeyboard(buttons)
  });
});

bot.action(/^get_pdf_(.+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  const contractId = ctx.match[1];
  
  const anim = await startLoadingAnimation(ctx, '⏳ Generating your PDF...');
  
  const { data: contract, error } = await supabase
    .from('contracts')
    .select('*')
    .eq('id', contractId)
    .single();

  if (error || !contract) {
    await stopLoadingAnimation(ctx, anim);
    return ctx.reply('❌ Contract not found.', persistentKeyboard);
  }

  try {
    const pdfBuffer = await generateContractPDF(contract);
    await stopLoadingAnimation(ctx, anim);
    await ctx.replyWithDocument(
      { source: pdfBuffer, filename: `Contract_${contractId}.pdf` },
      { caption: `📄 Here is your requested contract!` }
    );
  } catch (pdfError) {
    console.error('PDF Error:', pdfError);
    await stopLoadingAnimation(ctx, anim);
    await ctx.reply(`⚠️ Failed to generate PDF: ${pdfError.message}`);
  }
});

bot.command('settings', async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  
  const loadingMsg = await ctx.reply('⏳ Loading your profile...');
  const { data, error } = await supabase.from('users').select('*').eq('telegram_id', ctx.chat.id).single();
  
  await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id).catch(() => {});

  if (error || !data) {
    return ctx.scene.enter('SETUP_WIZARD');
  }

  const profileText = `
👤 <b>Your Current Profile</b>

<b>Role:</b> ${data.role === 'employer' ? 'Employer/Client' : 'Contractor/Freelancer'}
<b>Name:</b> ${data.full_name}
<b>Email:</b> ${data.email || 'N/A'}
<b>Phone:</b> ${data.phone || 'N/A'}
<b>Address:</b> ${data.address}
<b>VAT/Tax ID:</b> ${data.vat_id}
<b>Country:</b> ${data.country_name}
<b>Currency:</b> ${data.default_currency}
<b>Service Description:</b> ${data.default_service}
<b>Google Sheet Sync:</b> ${data.google_sheet_url ? '✅ Connected' : '❌ Not Connected'}

Would you like to edit this?`;

  ctx.reply(profileText, {
    parse_mode: 'HTML',
    ...Markup.inlineKeyboard([
      [Markup.button.callback('✏️ Edit Profile', 'edit_profile')],
      [Markup.button.callback('📊 Connect Google Sheet', 'connect_sheet')]
    ])
  });
});

bot.action('connect_sheet', (ctx) => {
  ctx.answerCbQuery();
  ctx.scene.enter('CONNECT_SHEET_SCENE');
});

bot.hears('⚙️ Settings', async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  // Simulate the /settings command
  ctx.message.text = '/settings';
  return bot.handleUpdate(ctx.update);
});

bot.action('edit_profile', async (ctx) => {
  await ctx.answerCbQuery();
  if (ctx.scene) ctx.scene.leave();
  ctx.scene.enter('SETUP_WIZARD');
});

bot.command('new_contract', (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  ctx.scene.enter('CONTRACT_WIZARD');
});

bot.hears('📝 New Contract', (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  ctx.scene.enter('CONTRACT_WIZARD');
});

bot.start(async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  const { data } = await supabase.from('users').select('*').eq('telegram_id', ctx.chat.id).single();
  if (data) {
    ctx.reply(`Welcome back, ${data.full_name}!\n\nSelect an option below or send /new_contract to create a contract.`, persistentKeyboard);
  } else {
    ctx.reply('Welcome to the Fast-E-Contract Bot! Let\'s set up your profile first.', Markup.removeKeyboard());
    ctx.scene.enter('SETUP_WIZARD');
  }
});

// Fallback for non-scene messages
bot.on('text', (ctx) => {
  ctx.reply('To begin, please select a command from the menu below:\n\n👉 /new_contract\n👉 /settings', persistentKeyboard);
});

// Global Error Handler to prevent crashes
bot.catch((err, ctx) => {
  console.error(`Ooops, encountered an error for ${ctx.updateType}`, err);
  if (ctx.chat) {
    ctx.reply('⚠️ Sorry, an internal server error occurred. Please try again.').catch(() => {});
  }
});

module.exports = bot;