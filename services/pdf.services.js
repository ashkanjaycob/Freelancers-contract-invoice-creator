async function generateContractPDF(data) {
  // HTML Template based on the uploaded Website Design Contract
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="fa" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Tahoma, Arial, sans-serif; padding: 40px; line-height: 1.8; color: #333; font-size: 14px; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px; }
        .title { font-size: 18px; font-weight: bold; }
        .section-title { font-weight: bold; font-size: 16px; margin-top: 20px; color: #2c3e50; background: #ecf0f1; padding: 5px 10px; border-radius: 4px; }
        .content { margin-top: 10px; text-align: justify; }
        .signatures { margin-top: 50px; display: flex; justify-content: space-between; }
        .signature-box { width: 40%; text-align: center; border-top: 1px dashed #000; padding-top: 10px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="title">بسمه تعالی</div>
        <div class="title">قرارداد طراحی و توسعه وب‌سایت</div>
      </div>

      <div class="section-title">ماده ۱: طرفین قرارداد</div>
      <div class="content">
        این قرارداد فی‌مابین <strong>${data.employer_name}</strong> به کدملی <strong>${data.employer_national_id}</strong> که از این پس در این قرارداد «کارفرما» نامیده می‌شود از یک طرف، 
        و <strong>${data.contractor_name}</strong> به کدملی <strong>${data.contractor_national_id}</strong> که از این پس «پیمانکار» نامیده می‌شود، منعقد می‌گردد.
      </div>

      <div class="section-title">ماده ۲: مبلغ قرارداد و شرایط پرداخت</div>
      <div class="content">
        <strong>الف) مبلغ کل:</strong> مبلغ انجام موضوع این قرارداد در مجموع <strong>${(data.total_amount || 0).toLocaleString()}</strong> ریال/تومان تعیین می‌گردد. <br>
        <strong>ب) پیش‌پرداخت (ودیعه):</strong> مبلغ <strong>${(data.deposit_amount || 0).toLocaleString()}</strong> ریال/تومان به عنوان پیش‌پرداخت در زمان عقد قرارداد پرداخت گردید. <br>
        <strong>ج) مبلغ باقیمانده:</strong> مابقی مبلغ به ارزش <strong>${(data.remaining_amount || 0).toLocaleString()}</strong> ریال/تومان پس از تحویل نهایی و تایید کارفرما پرداخت خواهد شد.
      </div>

      <div class="section-title">ماده ۳: تعهدات طرفین و پشتیبانی</div>
      <div class="content">
        ۱. کلیه اطلاعاتی که توسط کارفرما در اختیار پیمانکار قرار می‌گیرد، محرمانه تلقی می‌گردد.<br>
        ۲. خدمات پشتیبانی به مدت ۶ ماه از تاریخ تسویه حساب نهایی آغاز می‌شود.<br>
        ۳. پیمانکار متعهد می‌شود کلیه مشکلات فنی مربوط به وب‌سایت را در طول دوره قرارداد برطرف نماید.
      </div>

      <div class="signatures">
        <div class="signature-box">
          <strong>محل امضای کارفرما</strong><br>
          ${data.employer_name}
        </div>
        <div class="signature-box">
          <strong>محل امضای پیمانکار (مشتری)</strong><br>
          ${data.contractor_name}<br>
          ${data.signature ? `<img src="${data.signature}" alt="Signature" style="max-height: 80px; margin-top: 10px;" />` : '<span style="color: red;">(در انتظار امضا)</span>'}<br>
          ${data.securityLog ? `<div style="font-size: 10px; color: gray; margin-top: 5px;">IP: ${data.securityLog.ip}<br>Time: ${data.securityLog.timestamp}</div>` : ''}
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    // Launch headless browser
    const puppeteer = await import('puppeteer');
    const browser = await puppeteer.launch({ 
      headless: true, 
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    // Set HTML content
    await page.setContent(htmlContent, { waitUntil: 'domcontentloaded' });
    
    // Generate PDF buffer
    const pdfUint8Array = await page.pdf({ 
      format: 'A4', 
      printBackground: true,
      margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
    });
    
    await browser.close();
    return Buffer.from(pdfUint8Array);
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw new Error(`Failed to generate PDF: ${error.message}`);
  }
}

module.exports = { generateContractPDF };