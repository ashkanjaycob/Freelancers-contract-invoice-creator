async function generateContractPDF(data) {
  const formatCurrency = (num, currencyCode = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(num));

  let contractBody = '';

  let templateToUse = data.applied_template || data.custom_template;

  if (templateToUse) {
    try {
      const blocks = JSON.parse(templateToUse);
      if (Array.isArray(blocks)) {
        templateToUse = blocks.map(b => b.content).join('\n<br>\n');
      }
    } catch(e) {
      // Legacy HTML string, continue as normal
    }

    // Strip Tiptap variable span wrappers, keeping only the inner text (e.g. [Employer Name])
    const strippedTemplate = templateToUse.replace(/<span[^>]*data-variable="[^"]*"[^>]*>([^<]*)<\/span>/gi, '$1');

    const normalizedTemplate = strippedTemplate.replace(/&nbsp;/gi, ' ');
    const parsedText = normalizedTemplate
      .replace(/\[Date\]/gi, new Date().toLocaleDateString('en-GB'))
      .replace(/\[Employer Name\]/gi, data.employer_name || '')
      .replace(/\[Employer Address\]/gi, data.employer_address || '')
      .replace(/\[Employer VAT\]/gi, data.employer_vat_id || '')
      .replace(/\[Employer Email\]/gi, data.employer_email || 'N/A')
      .replace(/\[Employer Phone\]/gi, data.employer_phone || 'N/A')
      .replace(/\[Contractor Name\]/gi, data.contractor_name || '')
      .replace(/\[Contractor Address\]/gi, data.contractor_address || '')
      .replace(/\[Contractor VAT\]/gi, data.contractor_vat_id || '')
      .replace(/\[Contractor Email\]/gi, data.contractor_email || 'N/A')
      .replace(/\[Contractor Phone\]/gi, data.contractor_phone || 'N/A')
      .replace(/\[Service Description\]/gi, data.service_description || '')
      .replace(/\[Total Amount\]/gi, formatCurrency(data.total_amount, data.currency))
      .replace(/\[Deposit Amount\]/gi, formatCurrency(data.deposit_amount, data.currency))
      .replace(/\[Remaining Amount\]/gi, formatCurrency(data.remaining_amount, data.currency))
      .replace(/\[Country\]/gi, data.country_name || '');
      
    contractBody = `<div class="custom-template-content" style="font-size: 14px;">${parsedText}</div>`;
  } else {
    const defaultTemplate = `
<h2 class="ql-align-center">Independent Contractor Agreement</h2>
<p class="ql-align-center">Effective Date: [Date]</p>
<hr>
<h3>Article 1: The Parties</h3>
<p>This Agreement is entered into by and between:</p>
<p><br></p>
<p><strong>Client:</strong> [Employer Name]</p>
<p>Address: [Employer Address]</p>
<p>VAT/Tax ID: [Employer VAT]</p>
<p>Email: [Employer Email] | Phone: [Employer Phone]</p>
<p><br></p>
<p><strong>Independent Contractor:</strong> [Contractor Name]</p>
<p>Address: [Contractor Address]</p>
<p>VAT/Tax ID: [Contractor VAT]</p>
<p>Email: [Contractor Email] | Phone: [Contractor Phone]</p>
<p><br></p>
<h3>Article 2: Scope of Services</h3>
<p>The Contractor agrees to provide the following services to the Client with the highest professional standards:</p>
<p><br></p>
<p><em>[Service Description]</em></p>
<p><br></p>
<p>(Any additional details or specifications will be attached as an addendum to this Agreement).</p>
<p><br></p>
<h3>Article 3: Compensation &amp; Payment Terms</h3>
<p><strong>Total Fee:</strong> For the services rendered, the Client agrees to pay the Contractor a total of <strong>[Total Amount]</strong>, exclusive of VAT (if applicable).</p>
<p><strong>Upfront Deposit:</strong> A non-refundable deposit of <strong>[Deposit Amount]</strong> is required before the commencement of any work.</p>
<p><strong>Remaining Balance (Net 14):</strong> The remaining balance of <strong>[Remaining Amount]</strong> shall be paid within 14 days upon delivery of the final invoice. Late payments may be subject to statutory late payment interest.</p>
<p><br></p>
<h3>Article 4: Independent Contractor Status</h3>
<p>The Parties expressly agree that the Contractor is an independent entity. This Agreement does not create an employer-employee relationship, partnership, or joint venture. The Contractor is solely responsible for paying their own local taxes, social security, and insurance.</p>
<p><br></p>
<h3>Article 5: Intellectual Property</h3>
<p>Upon full and final payment of all fees outlined in Article 3, all intellectual property rights, copyrights, and ownership of the final deliverables shall be fully and permanently transferred to the Client.</p>
<p><br></p>
<h3>Article 6: Confidentiality &amp; GDPR Compliance</h3>
<p>The Contractor agrees to keep all proprietary business information of the Client strictly confidential. Both Parties agree to comply fully with the General Data Protection Regulation (GDPR) regarding the processing of any personal data under this Agreement.</p>
<p><br></p>
<h3>Article 7: Termination</h3>
<p>Either Party may terminate this Agreement at any time by providing a 14-day written notice. In the event of termination, the Client shall compensate the Contractor for all services satisfactorily performed up to the date of termination.</p>
<p><br></p>
<h3>Article 8: Governing Law</h3>
<p>This Agreement shall be governed by and construed in accordance with the laws of <strong>[Country]</strong>. Any disputes arising from this Agreement shall be subject to the exclusive jurisdiction of its courts.</p>
`;

    const parsedText = defaultTemplate
      .replace(/\[Date\]/gi, new Date().toLocaleDateString('en-GB'))
      .replace(/\[Employer Name\]/gi, data.employer_name || '')
      .replace(/\[Employer Address\]/gi, data.employer_address || '')
      .replace(/\[Employer VAT\]/gi, data.employer_vat_id || '')
      .replace(/\[Employer Email\]/gi, data.employer_email || 'N/A')
      .replace(/\[Employer Phone\]/gi, data.employer_phone || 'N/A')
      .replace(/\[Contractor Name\]/gi, data.contractor_name || '')
      .replace(/\[Contractor Address\]/gi, data.contractor_address || '')
      .replace(/\[Contractor VAT\]/gi, data.contractor_vat_id || '')
      .replace(/\[Contractor Email\]/gi, data.contractor_email || 'N/A')
      .replace(/\[Contractor Phone\]/gi, data.contractor_phone || 'N/A')
      .replace(/\[Service Description\]/gi, data.service_description || '')
      .replace(/\[Total Amount\]/gi, formatCurrency(data.total_amount, data.currency))
      .replace(/\[Deposit Amount\]/gi, formatCurrency(data.deposit_amount, data.currency))
      .replace(/\[Remaining Amount\]/gi, formatCurrency(data.remaining_amount, data.currency))
      .replace(/\[Country\]/gi, data.country_name || '');

    contractBody = `<div class="custom-template-content" style="font-size: 14px;">${parsedText}</div>`;
  }

  // HTML Template based on the uploaded Website Design Contract
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en" dir="ltr">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; color: #333; font-size: 14px; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px; }
        .title { font-size: 22px; font-weight: bold; }
        .section-title { font-weight: bold; font-size: 16px; margin-top: 25px; margin-bottom: 10px; color: #2c3e50; border-bottom: 1px solid #bdc3c7; padding-bottom: 5px; }
        .content { margin-top: 10px; text-align: justify; }
        .signatures { margin-top: 50px; display: flex; justify-content: space-between; }
        .signature-box { width: 45%; border-top: 1px solid #000; padding-top: 10px; }
        .signature-box strong { display: block; margin-bottom: 10px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="title">Independent Contractor Agreement</div>
        <div>Effective Date: ${new Date().toLocaleDateString('en-GB')}</div>
      </div>

      ${contractBody}

      <div class="signatures">
        <div class="signature-box">
          <strong>Client Signature:</strong><br>
          ${data.employer_name}<br>
          ${data.employer_signature ? `<img src="${data.employer_signature}" alt="Signature" style="max-height: 80px; margin-top: 10px;" />` : '<span style="color: red;">(Awaiting Signature)</span>'}<br>
        </div>
        <div class="signature-box">
          <strong>Contractor Signature:</strong><br>
          ${data.contractor_name}<br>
          ${data.contractor_signature ? `<img src="${data.contractor_signature}" alt="Signature" style="max-height: 80px; margin-top: 10px;" />` : '<span style="color: red;">(Awaiting Signature)</span>'}<br>
        </div>
      </div>
      ${data.security_log ? `<div style="font-size: 10px; color: gray; margin-top: 20px; text-align: center;">Document Finalized by IP: ${data.security_log.ip} | Time: ${data.security_log.timestamp}</div>` : ''}
      <div style="font-size: 10px; color: #7f8c8d; margin-top: 40px; text-align: center; border-top: 1px dashed #bdc3c7; padding-top: 10px;">
        Generated &amp; Secured via Fast-E-Contract Telegram Bot (@FastEContractBot)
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