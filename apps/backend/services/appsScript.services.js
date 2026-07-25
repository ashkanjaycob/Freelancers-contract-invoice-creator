const appendContractToSheet = async (scriptUrl, rowData, pdfBase64 = null) => {
  if (!scriptUrl || !scriptUrl.startsWith('https://script.google.com/')) {
    console.warn('Invalid Apps Script URL provided by user:', scriptUrl);
    return false;
  }

  try {
    // Map the array to an object so the Apps Script can easily parse it
    const payload = {
      date: rowData[0] || '',
      status: rowData[1] || '',
      clientName: rowData[2] || '',
      clientEmail: rowData[3] || '',
      amount: rowData[4] || '',
      link: rowData[5] || '',
      pdfBase64: pdfBase64
    };

    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log(`✅ Successfully sent data to Apps Script Webhook.`);
    return true;
  } catch (error) {
    console.error('Error sending data to Apps Script:', error.message);
    return false;
  }
};

module.exports = { appendContractToSheet };
