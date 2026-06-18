async function generateContractPDF(data) {
  const formatCurrency = (num, currencyCode = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(num));

  let contractBody = '';

  if (data.custom_template) {
    const parsedText = data.custom_template
      .replace(/\[Employer\]/gi, data.employer_name)
      .replace(/\[Contractor\]/gi, data.contractor_name)
      .replace(/\[Amount\]/gi, formatCurrency(data.total_amount, data.currency))
      .replace(/\[Service\]/gi, data.service_description)
      .replace(/\[Date\]/gi, new Date().toLocaleDateString('en-GB'));
      
    contractBody = `<div class="custom-template-content" style="font-size: 14px;">${parsedText}</div>`;
  } else {
    contractBody = `
      <div class="section-title">Article 1: The Parties</div>
      <div class="content">
        This Agreement is entered into by and between:<br><br>
        <strong>Client:</strong> ${data.employer_name}<br>
        Address: ${data.employer_address}<br>
        VAT/Tax ID: ${data.employer_vat_id}<br>
        Email: ${data.employer_email || 'N/A'} | Phone: ${data.employer_phone || 'N/A'}<br><br>
        <strong>Independent Contractor:</strong> ${data.contractor_name}<br>
        Address: ${data.contractor_address}<br>
        VAT/Tax ID: ${data.contractor_vat_id}<br>
        Email: ${data.contractor_email || 'N/A'} | Phone: ${data.contractor_phone || 'N/A'}
      </div>

      <div class="section-title">Article 2: Scope of Services</div>
      <div class="content">
        The Contractor agrees to provide the following services to the Client with the highest professional standards:<br><br>
        <em>${data.service_description}</em><br><br>
        (Any additional details or specifications will be attached as an addendum to this Agreement).
      </div>

      <div class="section-title">Article 3: Compensation & Payment Terms</div>
      <div class="content">
        <strong>Total Fee:</strong> For the services rendered, the Client agrees to pay the Contractor a total of <strong>${formatCurrency(data.total_amount, data.currency)}</strong>, exclusive of VAT (if applicable).<br>
        <strong>Upfront Deposit:</strong> A non-refundable deposit of <strong>${formatCurrency(data.deposit_amount, data.currency)}</strong> is required before the commencement of any work.<br>
        <strong>Remaining Balance (Net 14):</strong> The remaining balance of <strong>${formatCurrency(data.remaining_amount, data.currency)}</strong> shall be paid within 14 days upon delivery of the final invoice. Late payments may be subject to statutory late payment interest.
      </div>

      <div class="section-title">Article 4: Independent Contractor Status</div>
      <div class="content">
        The Parties expressly agree that the Contractor is an independent entity. This Agreement does not create an employer-employee relationship, partnership, or joint venture. The Contractor is solely responsible for paying their own local taxes, social security, and insurance.
      </div>

      <div class="section-title">Article 5: Intellectual Property</div>
      <div class="content">
        Upon full and final payment of all fees outlined in Article 3, all intellectual property rights, copyrights, and ownership of the final deliverables shall be fully and permanently transferred to the Client.
      </div>

      <div class="section-title">Article 6: Confidentiality & GDPR Compliance</div>
      <div class="content">
        The Contractor agrees to keep all proprietary business information of the Client strictly confidential.<br>
        Both Parties agree to comply fully with the General Data Protection Regulation (GDPR) regarding the processing of any personal data under this Agreement.
      </div>

      <div class="section-title">Article 7: Termination</div>
      <div class="content">
        Either Party may terminate this Agreement at any time by providing a 14-day written notice. In the event of termination, the Client shall compensate the Contractor for all services satisfactorily performed up to the date of termination.
      </div>

      <div class="section-title">Article 8: Governing Law</div>
      <div class="content">
        This Agreement shall be governed by and construed in accordance with the laws of <strong>${data.country_name}</strong>. Any disputes arising from this Agreement shall be subject to the exclusive jurisdiction of its courts.
      </div>
    `;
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