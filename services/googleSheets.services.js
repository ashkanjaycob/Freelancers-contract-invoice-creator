const { google } = require('googleapis');

const getGoogleSheetsClient = () => {
  if (!process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    console.warn('⚠️ GOOGLE_SERVICE_ACCOUNT_JSON is not configured.');
    return null;
  }
  try {
    const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    return google.sheets({ version: 'v4', auth });
  } catch (error) {
    console.error('Failed to initialize Google Sheets client:', error.message);
    return null;
  }
};

const extractSpreadsheetId = (url) => {
  if (!url) return null;
  const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : null;
};

const appendContractToSheet = async (sheetUrl, rowData) => {
  const sheets = getGoogleSheetsClient();
  if (!sheets) return false;

  const spreadsheetId = extractSpreadsheetId(sheetUrl);
  if (!spreadsheetId) {
    console.warn('Invalid Google Sheets URL provided by user:', sheetUrl);
    return false;
  }

  try {
    // Append to any available sheet by just specifying a generic range
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'A:Z', 
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [rowData],
      },
    });
    console.log(`✅ Successfully appended row to Google Sheet (${spreadsheetId})`);
    return true;
  } catch (error) {
    console.error('Error appending to Google Sheet:', error.message);
    return false;
  }
};

module.exports = { appendContractToSheet };
