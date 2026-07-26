const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });
require('../services/telegramDns.service');
const { Telegraf, Scenes, session, Markup } = require("telegraf");
const { createClient } = require("@supabase/supabase-js");
const { generateContractPDF } = require("../services/pdf.services");
const { getFrontendUrl } = require("../services/frontendUrl.service");
const { generateInvoicePDF } = require("../services/invoice.services");
const jwt = require("jsonwebtoken");

const persistentKeyboard = Markup.keyboard([
  ["📝 New Contract", "📄 My Contracts"],
  ["⚙️ Settings", "🌐 Web Dashboard"],
]).resize();

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// ==========================================
// 1. CONNECT SHEET WIZARD
// ==========================================
const connectSheetScene = new Scenes.WizardScene(
  "CONNECT_SHEET_SCENE",
  async (ctx) => {
    await ctx.reply(
      "📊 <b>Connect Google Sheet (Apps Script Method)</b>\n\n" +
        "1. Open your Google Sheet, click <b>Extensions</b> -> <b>Apps Script</b>.\n" +
        "2. Paste the exact code below into the editor.\n" +
        "3. Click <b>Deploy</b> -> <b>New deployment</b>.\n" +
        "4. Set type to <b>Web app</b>, access to <b>Anyone</b>, and click Deploy.\n" +
        "5. Copy the <b>Web app URL</b> it gives you and paste it here!",
      {
        parse_mode: "HTML",
        ...Markup.keyboard([["❌ Cancel Action"]]).resize(),
      },
    );
    await ctx.reply(
      `<pre><code class="language-javascript">function doPost(e) {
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
}</code></pre>`,
      { parse_mode: "HTML" },
    );
    return ctx.wizard.next();
  },
  async (ctx) => {
    if (!ctx.message || !ctx.message.text) return;
    if (ctx.message.text === "❌ Cancel Action") {
      ctx.scene.leave();
      return ctx.reply(
        "❌ Operation cancelled.\n\nYour current task has been aborted. Whenever you are ready to begin a new process, please send /start to restart the flow.",
        persistentKeyboard,
      );
    }

    const url = ctx.message.text;
    if (!url.startsWith("https://script.google.com/")) {
      await ctx.reply(
        "⚠️ Invalid URL! The link must start with https://script.google.com/. Try again or press Cancel.",
      );
      return;
    }

    const { error } = await supabase
      .from("users")
      .update({ google_sheet_url: url })
      .eq("telegram_id", ctx.chat.id);

    if (error) {
      console.error("Failed to update google sheet url:", error);
      await ctx.reply(
        "❌ Failed to save. Please try again later.",
        persistentKeyboard,
      );
    } else {
      await ctx.reply(
        "✅ Successfully connected! Your drafts and signed contracts will now automatically sync to this sheet.",
        persistentKeyboard,
      );
    }
    return ctx.scene.leave();
  },
);

// ==========================================
// 2. INITIALIZATION & GLOBAL HANDLERS
// ==========================================
let botOptions = {};
const proxyUrl = process.env.BOT_PROXY || process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
if (proxyUrl) {
  try {
    const { HttpsProxyAgent } = require('https-proxy-agent');
    console.log(`📡 Using proxy for Telegram Bot: ${proxyUrl}`);
    botOptions.telegram = { agent: new HttpsProxyAgent(proxyUrl) };
  } catch (err) {
    console.warn('⚠️ Could not initialize https-proxy-agent:', err.message);
  }
}

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN, botOptions);
const stage = new Scenes.Stage([connectSheetScene]);

bot.use(session());

// Custom interceptor to force-quit scenes on commands
bot.use((ctx, next) => {
  const text = ctx.message?.text;
  if (
    text &&
    (text.startsWith("/") ||
      text === "❌ Cancel Action" ||
      text === "📝 New Contract" ||
      text === "⚙️ Settings" ||
      text === "📄 My Contracts" ||
      text === "help")
  ) {
    if (ctx.session && ctx.session.__scenes) {
      delete ctx.session.__scenes; // Wipe active scene from session
    }
  }
  return next();
});

bot.use(stage.middleware());

bot.telegram
  .setMyCommands([
    { command: "start", description: "Start Fast E Contract" },
    { command: "custom_template", description: "Customize Contract Template" },
    { command: "settings", description: "Edit your profile & settings" },
    { command: "help", description: "How to use this bot" },
    { command: "cancel", description: "Cancel current operation" },
  ])
  .catch(console.error);

const checkProfileAndSignature = async (ctx) => {
  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("telegram_id", ctx.chat.id)
    .single();
  if (error || !user) {
    await ctx.reply("⚠️ You must set up your profile first. Type /settings.");
    return false;
  }
  if (!user.signature) {
    const frontendUrl = getFrontendUrl();
    const sigLink = `${frontendUrl}/?profile_id=${ctx.chat.id}`;
    if (sigLink.startsWith("https://")) {
      await ctx.reply(
        "⚠️ You must set up your signature first to use the bot features.",
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: "✍️ Draw Signature", web_app: { url: sigLink } }],
            ],
          },
        },
      );
    } else {
      await ctx.reply(
        `⚠️ You must set up your signature first to use the bot features:\n${sigLink}`
      );
    }
    return false;
  }
  return true;
};

bot.command("custom_template", async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  if (!(await checkProfileAndSignature(ctx))) return;

  const frontendUrl = getFrontendUrl();
  const webAppUrl = `${frontendUrl}/editor?telegram_id=${ctx.chat.id}`;
  if (webAppUrl.startsWith("https://")) {
    ctx.reply("🎨 <b>Custom Template Editor</b>", {
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "🖌️ Customize Template", web_app: { url: webAppUrl } }],
        ],
      },
    });
  } else {
    ctx.reply(`🎨 <b>Visual Editor</b>\n${webAppUrl}`, { parse_mode: "HTML" });
  }
});

bot.command("cancel", (ctx) =>
  ctx.reply("❌ Operation cancelled.\n\nYour current task has been aborted. Whenever you are ready to begin a new process, please send /start to restart the flow.", persistentKeyboard),
);

bot.hears("❌ Cancel Action", (ctx) =>
  ctx.reply(
    "❌ Operation cancelled.\n\nYour current task has been aborted. Whenever you are ready to begin a new process, please send /start to restart the flow.",
    persistentKeyboard,
  ),
);

bot.command("help", (ctx) => {
  ctx.reply(
    "🤖 <b>Welcome to Fast-E-Contract Help</b>\n\n" +
      "This bot allows you to easily generate legally binding contracts and sign them digitally.\n\n" +
      "<b>Quick Navigation:</b>\n" +
      "1️⃣ <b>New Contract:</b> (/new_contract) Opens a web form to create a new contract.\n" +
      "2️⃣ <b>My Contracts:</b> (/my_contracts) View and download past contracts.\n" +
      "3️⃣ <b>Settings:</b> (/settings) Edit your default profile, address, and VAT ID.\n" +
      "4️⃣ <b>Web Dashboard:</b> (/dashboard) Open your full dashboard in a browser.\n" +
      "5️⃣ <b>Custom Template:</b> (/custom_template) Completely customize your contract layout.\n",
    { parse_mode: "HTML", ...persistentKeyboard },
  );
});

bot.hears("📄 My Contracts", async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  if (!(await checkProfileAndSignature(ctx))) return;
  const loadingMsg = await ctx.reply("⏳ Fetching your contracts...");
  const { data: contracts, error } = await supabase
    .from("contracts")
    .select("id, employer_name, contractor_name, status, created_at")
    .eq("payment_ref_number", String(ctx.chat.id))
    .eq("status", "Signed")
    .order("created_at", { ascending: false })
    .limit(10);

  await ctx.telegram
    .deleteMessage(ctx.chat.id, loadingMsg.message_id)
    .catch(() => {});

  if (error)
    return ctx.reply("❌ Failed to fetch contracts. Please try again.");
  if (!contracts || contracts.length === 0)
    return ctx.reply(
      "📭 You don't have any contracts yet. Type /new_contract to get started!",
    );

  let message = "📁 <b>Your Recent Contracts</b>\n\n";
  contracts.forEach((c, idx) => {
    const date = new Date(c.created_at).toLocaleDateString("en-GB");
    message += `${idx + 1}. ✅ <b>${c.employer_name} & ${c.contractor_name}</b>\n   Status: ${c.status} | Date: ${date}\n\n`;
  });
  message += "Select a contract below to instantly download the PDF:";

  const buttons = contracts.map((c, idx) => [
    Markup.button.callback(`📥 Download #${idx + 1}`, `get_pdf_${c.id}`),
  ]);
  ctx.reply(message, { parse_mode: "HTML", ...Markup.inlineKeyboard(buttons) });
});

bot.action(/^get_pdf_(.+)$/, async (ctx) => {
  await ctx.answerCbQuery();
  const contractId = ctx.match[1];

  const originalKeyboard =
    ctx.callbackQuery.message.reply_markup.inline_keyboard;
  const newKeyboard = originalKeyboard.map((row) =>
    row.map((btn) => {
      if (btn.callback_data === `get_pdf_${contractId}`) {
        return { text: `⏳ Generating PDF...`, callback_data: "ignore_click" };
      }
      return { text: `⏳ Please wait...`, callback_data: "ignore_click" };
    }),
  );

  try {
    await ctx
      .editMessageReplyMarkup({ inline_keyboard: newKeyboard })
      .catch(() => {});
    const { data: contract, error } = await supabase
      .from("contracts")
      .select("*")
      .eq("id", contractId)
      .single();
    if (error || !contract) {
      await ctx
        .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
        .catch(() => {});
      return ctx.reply("❌ Contract not found.", persistentKeyboard);
    }

    const pdfBuffer = await generateContractPDF(contract);
    await ctx.replyWithDocument(
      { source: pdfBuffer, filename: `Contract_${contractId}.pdf` },
      { caption: `📄 Here is your requested contract!` },
    );
    await ctx
      .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
      .catch(() => {});
  } catch (pdfError) {
    await ctx
      .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
      .catch(() => {});
    await ctx.reply(`⚠️ Failed to generate PDF: ${pdfError.message}`);
  }
});

const handleSettings = async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  const loadingMsg = await ctx.reply("⏳ Loading your profile...");
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("telegram_id", ctx.chat.id)
    .single();
  await ctx.telegram
    .deleteMessage(ctx.chat.id, loadingMsg.message_id)
    .catch(() => {});

  const frontendUrl = getFrontendUrl();
  const webAppUrl = `${frontendUrl}/profile?id=${ctx.chat.id}`;

  if (error || !data) {
    if (webAppUrl.startsWith("https://")) {
      return ctx.reply("Welcome! Please set up your profile to continue.", {
        reply_markup: {
          inline_keyboard: [
            [{ text: "⚙️ Setup Profile", web_app: { url: webAppUrl } }],
          ],
        },
      });
    } else {
      return ctx.reply(`Welcome! Please set up your profile to continue:\n${webAppUrl}`);
    }
  }

  const profileText = `
👤 <b>Your Current Profile</b>

<b>Role:</b> ${data.role === "employer" ? "Employer/Client" : "Contractor/Freelancer"}
<b>Name:</b> ${data.full_name}
<b>Email:</b> ${data.email || "N/A"}
<b>Phone:</b> ${data.phone || "N/A"}
<b>Address:</b> ${data.address}
<b>Google Sheet Sync:</b> ${data.google_sheet_url ? "✅ Connected" : "❌ Not Connected"}

Would you like to edit this?`;

  const sigLink = `${frontendUrl}/?profile_id=${ctx.chat.id}`;

  if (webAppUrl.startsWith("https://")) {
    ctx.reply(profileText, {
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "✏️ Edit Profile", web_app: { url: webAppUrl } }],
          [{ text: "✍️ Edit Signature", web_app: { url: sigLink } }],
          [{ text: "📊 Connect Google Sheet", callback_data: "connect_sheet" }],
        ],
      },
    });
  } else {
    ctx.reply(`${profileText}\n\n🔗 <b>Edit Profile:</b> ${webAppUrl}\n🔗 <b>Edit Signature:</b> ${sigLink}`, {
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "📊 Connect Google Sheet", callback_data: "connect_sheet" }],
        ],
      },
    });
  }
};

bot.action("connect_sheet", (ctx) => {
  ctx.answerCbQuery();
  ctx.scene.enter("CONNECT_SHEET_SCENE");
});

bot.command("settings", handleSettings);
bot.hears("⚙️ Settings", handleSettings);

const handleNewContract = async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  if (!(await checkProfileAndSignature(ctx))) return;

  const frontendUrl = getFrontendUrl();
  const webAppUrl = `${frontendUrl}/contract?id=${ctx.chat.id}`;

  console.log(
    `[BOT] User ${ctx.chat.id} triggered new_contract. URL: ${webAppUrl}`,
  );

  if (webAppUrl.startsWith("https://")) {
    ctx.reply(
      "📝 <b>Create New Contract</b>\n\nClick the button below to open the secure form and enter the contract details.",
      {
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "📝 Open Contract Form", web_app: { url: webAppUrl } }],
          ],
        },
      },
    );
  } else {
    ctx.reply(
      `📝 <b>Create New Contract</b>\n\nOpen the link below to enter the contract details:\n\n${webAppUrl}`,
      { parse_mode: "HTML" }
    );
  }
};

bot.command("new_contract", handleNewContract);
bot.hears("📝 New Contract", handleNewContract);

bot.start(async (ctx) => {
  if (ctx.scene) ctx.scene.leave();
  const { data } = await supabase
    .from("users")
    .select("*")
    .eq("telegram_id", ctx.chat.id)
    .single();

  if (data) {
    ctx.reply(
      `Welcome back, <b>${data.full_name}</b>!\n\n` +
        `Please select an option from the menu below:\n\n` +
        `1️⃣ <b>New Contract</b> (/new_contract)\n` +
        `2️⃣ <b>My Contracts</b> (/my_contracts)\n` +
        `3️⃣ <b>Settings</b> (/settings)\n` +
        `4️⃣ <b>Web Dashboard</b> (/dashboard)`,
      { parse_mode: "HTML", ...persistentKeyboard },
    );
  } else {
    const frontendUrl = getFrontendUrl();
    const webAppUrl = `${frontendUrl}/profile?id=${ctx.chat.id}`;

    ctx.reply(
      "Welcome to the Fast-E-Contract Bot! Let's set up your profile first.",
      {
        reply_markup: {
          keyboard: persistentKeyboard.reply_markup.keyboard,
          resize_keyboard: true,
          is_persistent: true,
        },
      },
    );
    if (webAppUrl.startsWith("https://")) {
      ctx.reply(
        "Click the button below to initialize your profile details securely:",
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: "⚙️ Setup Profile", web_app: { url: webAppUrl } }],
            ],
          },
        },
      );
    } else {
      ctx.reply(`Initialize your profile details here:\n${webAppUrl}`);
    }
  }
});

// Generate Invoice Handler
bot.action(/^generate_invoice_(.+)$/, async (ctx) => {
  const contractId = ctx.match[1];
  await ctx.answerCbQuery("Processing invoice...");

  const originalKeyboard =
    ctx.callbackQuery.message.reply_markup.inline_keyboard;
  const newKeyboard = originalKeyboard.map((row) =>
    row.map((btn) => {
      if (btn.callback_data === `generate_invoice_${contractId}`) {
        return {
          text: `⏳ Generating Invoice...`,
          callback_data: "ignore_click",
        };
      }
      return { text: `⏳ Please wait...`, callback_data: "ignore_click" };
    }),
  );

  try {
    await ctx
      .editMessageReplyMarkup({ inline_keyboard: newKeyboard })
      .catch(() => {});

    // Get contract data
    const { data: contractData, error: fetchError } = await supabase
      .from("contracts")
      .select("*")
      .eq("id", contractId)
      .single();

    if (fetchError || !contractData) {
      await ctx
        .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
        .catch(() => {});
      return ctx.reply("⚠️ Contract not found or error fetching data.");
    }

    // Check if invoice already exists
    const { data: existingInvoice } = await supabase
      .from("invoices")
      .select("*")
      .eq("contract_id", contractId)
      .single();

    let invoiceRecord = existingInvoice;

    // Create new invoice record if it doesn't exist
    if (!existingInvoice) {
      const { data: newInvoice, error: insertError } = await supabase
        .from("invoices")
        .insert([
          {
            contract_id: contractId,
            invoice_number: `INV-${contractId.substring(0, 8).toUpperCase()}`,
          },
        ])
        .select()
        .single();

      if (insertError) {
        console.error("Invoice insert error:", insertError);
        await ctx
          .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
          .catch(() => {});
        return ctx.reply("⚠️ Error creating invoice record.");
      }
      invoiceRecord = newInvoice;
    }

    // Fetch user settings for taxes
    const { data: userData } = await supabase
      .from("users")
      .select("tax_rate, fixed_tax_amount, income_tax_rate")
      .eq("telegram_id", contractData.payment_ref_number)
      .single();

    // Generate PDF
    const pdfBuffer = await generateInvoicePDF(
      contractData,
      invoiceRecord,
      userData || {},
    );

    // Send back to user
    await ctx.replyWithDocument(
      { source: pdfBuffer, filename: `${invoiceRecord.invoice_number}.pdf` },
      {
        caption: `✅ Here is your invoice for contract with ${contractData.contractor_name}.`,
      },
    );

    await ctx
      .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
      .catch(() => {});
  } catch (error) {
    await ctx
      .editMessageReplyMarkup({ inline_keyboard: originalKeyboard })
      .catch(() => {});
    console.error("Invoice generation error:", error);
    ctx.reply(`⚠️ Failed to generate invoice: ${error.message}`);
  }
});

bot.action("ignore_click", (ctx) =>
  ctx.answerCbQuery("⏳ Please wait until the current operation finishes..."),
);

// Dashboard Command
const dashboardHandler = async (ctx) => {
  if (!(await checkProfileAndSignature(ctx))) return;
  const telegramId = ctx.from.id;

  // Generate a short-lived (5 minute) magic token
  const payload = { telegram_id: telegramId };
  const jwtSecret = process.env.SUPABASE_JWT_SECRET || process.env.SUPABASE_KEY;
  const magicToken = jwt.sign(payload, jwtSecret, { expiresIn: "5m" });

  const baseUrl =
    process.env.DASHBOARD_URL || "https://dashboard.fastcontract.xyz";
  // Note: we're removing the trailing slash if present to safely append the path
  const cleanBaseUrl = baseUrl.replace(/\/$/, "");
  const dashboardUrl = `${cleanBaseUrl}/auth/magic?token=${magicToken}`;

  ctx.reply(
    '🚀 Access your full Web Dashboard here! This secure link will log you in automatically and expires in 5 minutes. You can also "Add to Home Screen" to use it as an app.',
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🌐 Open Web Dashboard", url: dashboardUrl }],
        ],
      },
    },
  );
};

bot.command("dashboard", dashboardHandler);
bot.hears("🌐 Web Dashboard", dashboardHandler);

// Fallback for non-scene messages
bot.on("text", (ctx) => {
  ctx.reply(
    `To begin, please select a command from the menu below:\n\n` +
      `1️⃣ <b>New Contract</b> (/new_contract)\n` +
      `2️⃣ <b>My Contracts</b> (/my_contracts)\n` +
      `3️⃣ <b>Settings</b> (/settings)\n` +
      `4️⃣ <b>Web Dashboard</b> (/dashboard)`,
    { parse_mode: "HTML", ...persistentKeyboard },
  );
});

// Global Error Handler to prevent crashes
bot.catch((err, ctx) => {
  console.error(`Ooops, encountered an error for ${ctx.updateType}`, err);
  if (ctx.chat) {
    ctx
      .reply("⚠️ Sorry, an internal server error occurred. Please try again.")
      .catch(() => {});
  }
});

module.exports = bot;
