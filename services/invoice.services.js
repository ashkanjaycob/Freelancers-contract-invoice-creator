async function generateInvoicePDF(contractData, invoiceRecord, userData = {}) {
  const formatCurrency = (num, currencyCode = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(num));

  // Determine invoice issue dates
  const issuedDate = new Date(invoiceRecord.issued_date || Date.now()).toLocaleDateString('en-GB');
  // Note: Due Date calculation removed per user request

  const taxRate = Number(userData.tax_rate) || 0;
  const fixedTax = Number(userData.fixed_tax_amount) || 0;
  const incomeTaxRate = Number(userData.income_tax_rate) || 0;

  const subtotal = Number(contractData.total_amount) || 0;
  const taxAmount = subtotal * (taxRate / 100);
  const incomeTaxAmount = subtotal * (incomeTaxRate / 100);
  const deposit = Number(contractData.deposit_amount) || 0;

  const totalDue = subtotal + taxAmount + fixedTax - incomeTaxAmount - deposit;

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; margin: 0; padding: 40px; font-size: 14px; }
        .invoice-box { max-width: 800px; margin: auto; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, 0.15); }
        .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .header .title { font-size: 45px; line-height: 45px; color: #333; font-weight: bold; }
        .header .invoice-details { text-align: right; }
        .header .invoice-details table { width: 100%; text-align: right; border-collapse: collapse; }
        .header .invoice-details table td { padding: 5px; }
        .info-section { display: flex; justify-content: space-between; margin-bottom: 40px; }
        .info-section > div { width: 45%; }
        .info-section h3 { margin-top: 0; margin-bottom: 10px; font-size: 16px; color: #555; text-transform: uppercase; border-bottom: 2px solid #eee; padding-bottom: 5px; }
        .info-section p { margin: 5px 0; line-height: 1.4; }
        table.items { width: 100%; line-height: inherit; text-align: left; border-collapse: collapse; margin-bottom: 30px; }
        table.items th { background: #f0f0f0; border-bottom: 2px solid #ddd; padding: 12px; color: #333; font-weight: bold; }
        table.items td { padding: 12px; border-bottom: 1px solid #eee; }
        table.items tbody tr:nth-child(even) { background-color: #f9f9f9; }
        table.items td.right, table.items th.right { text-align: right; }
        table.totals { width: 50%; float: right; border-collapse: collapse; }
        table.totals td { padding: 10px; border-bottom: 1px solid #eee; text-align: right; }
        table.totals tr:last-child td { border-bottom: none; font-weight: bold; font-size: 16px; background: #f8f8f8; }
        .clearfix::after { content: ""; clear: both; display: table; }
        .footer { margin-top: 60px; text-align: center; color: #777; font-size: 11px; border-top: 1px solid #eee; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="header">
          <div class="title">INVOICE</div>
          <div class="invoice-details">
            <table>
              <tr>
                <td><strong>Invoice #</strong></td>
                <td>${invoiceRecord.invoice_number}</td>
              </tr>
              <tr>
                <td><strong>Date:</strong></td>
                <td>${issuedDate}</td>
              </tr>
            </table>
          </div>
        </div>

        <div class="info-section">
          <div>
            <h3>Billed From</h3>
            <p><strong>${contractData.employer_name}</strong></p>
            ${contractData.employer_address ? `<p>${contractData.employer_address}</p>` : ''}
            ${contractData.employer_email ? `<p>${contractData.employer_email}</p>` : ''}
            ${contractData.employer_phone ? `<p>${contractData.employer_phone}</p>` : ''}
            ${contractData.employer_vat_id ? `<p>VAT ID: ${contractData.employer_vat_id}</p>` : ''}
          </div>
          <div>
            <h3>Billed To</h3>
            <p><strong>${contractData.contractor_name}</strong></p>
            ${contractData.contractor_address ? `<p>${contractData.contractor_address}</p>` : ''}
            ${contractData.contractor_email ? `<p>${contractData.contractor_email}</p>` : ''}
            ${contractData.contractor_phone ? `<p>${contractData.contractor_phone}</p>` : ''}
            ${contractData.contractor_vat_id ? `<p>VAT ID: ${contractData.contractor_vat_id}</p>` : ''}
          </div>
        </div>

        <table class="items">
          <thead>
            <tr>
              <th>Description</th>
              <th class="right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${contractData.service_description || 'Professional Services rendered as per agreement.'}</td>
              <td class="right">${formatCurrency(contractData.total_amount, contractData.currency)}</td>
            </tr>
          </tbody>
        </table>

        <table class="totals">
          <tr>
            <td>Subtotal:</td>
            <td>${formatCurrency(subtotal, contractData.currency)}</td>
          </tr>
          ${taxAmount > 0 ? `
          <tr>
            <td>Standard Tax (${taxRate}%):</td>
            <td>${formatCurrency(taxAmount, contractData.currency)}</td>
          </tr>
          ` : ''}
          ${fixedTax > 0 ? `
          <tr>
            <td>Fixed Tax/Fee:</td>
            <td>${formatCurrency(fixedTax, contractData.currency)}</td>
          </tr>
          ` : ''}
          ${incomeTaxAmount > 0 ? `
          <tr>
            <td>Income/Withholding Tax (${incomeTaxRate}%):</td>
            <td style="color: red;">-${formatCurrency(incomeTaxAmount, contractData.currency)}</td>
          </tr>
          ` : ''}
          ${deposit > 0 ? `
          <tr>
            <td>Less Deposit Paid:</td>
            <td style="color: green;">-${formatCurrency(deposit, contractData.currency)}</td>
          </tr>
          ` : ''}
          <tr>
            <td><strong>Balance Due:</strong></td>
            <td><strong>${formatCurrency(totalDue, contractData.currency)}</strong></td>
          </tr>
        </table>
        
        <div class="clearfix"></div>

        <div style="margin-top: 50px;">
          <p><strong>Notes / Payment Terms:</strong></p>
          <p>Thank you for your business!</p>
        </div>

        <div class="footer">
          Generated via Fast-E-Contract (@FastEContractBot) &bull; Reference Contract ID: ${contractData.id}
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    const puppeteer = await import('puppeteer');
    const browser = await puppeteer.launch({ 
      headless: true, 
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    await page.setContent(htmlContent, { waitUntil: 'domcontentloaded' });
    
    const pdfUint8Array = await page.pdf({ 
      format: 'A4', 
      printBackground: true,
      margin: { top: '0px', bottom: '0px', left: '0px', right: '0px' }
    });
    
    await browser.close();
    return Buffer.from(pdfUint8Array);
  } catch (error) {
    console.error('Invoice PDF Generation Error:', error);
    throw new Error(`Failed to generate Invoice PDF: ${error.message}`);
  }
}

module.exports = { generateInvoicePDF };
