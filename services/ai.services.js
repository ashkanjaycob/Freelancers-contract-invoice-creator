const fs = require('fs');

const MIMO_API_KEY = 'sk-st0me8n3lx4ulortt7f2dphv2fgq9n8al5z5mjr4awvtm704';
const MIMO_BASE_URL = 'https://api.xiaomimimo.com/v1';

/**
 * Transcribes an audio buffer using Xiaomi MiMo API.
 * @param {Buffer} audioBuffer - The downloaded audio buffer from Telegram
 * @returns {Promise<string>} - The transcribed text
 */
async function transcribeAudio(audioBuffer) {
  try {
    const formData = new FormData();
    const blob = new Blob([audioBuffer], { type: 'audio/ogg' });
    formData.append('file', blob, 'voice.ogg');
    formData.append('model', 'mimo-v2.5-asr');

    const response = await fetch(`${MIMO_BASE_URL}/audio/transcriptions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MIMO_API_KEY}`
      },
      body: formData
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`MiMo ASR API Error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return data.text || '';
  } catch (error) {
    console.error('Error in transcribeAudio:', error);
    throw error;
  }
}

/**
 * Extracts structured contract data from transcribed text using Xiaomi MiMo API.
 * @param {string} text - The transcribed text from the user's voice
 * @returns {Promise<Object>} - The extracted JSON data
 */
async function extractContractData(text) {
  try {
    const systemPrompt = `You are a data extraction assistant. Your job is to extract contract details from the user's voice message transcription and return them in strict JSON format.
Extract the following fields if present:
- "other_name": The full name of the other party.
- "other_address": The full address of the other party.
- "other_vat": The VAT or Tax ID number.
- "other_email": The email address.
- "other_phone": The full phone number including country code.
- "total_amount": The total contract amount (as a number).
- "deposit_amount": The deposit amount paid upfront (as a number).

If a field is not mentioned, DO NOT include it in the JSON output, or set it to null.
Do NOT make up any information.`;

    const response = await fetch(`${MIMO_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MIMO_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mimo-v2.5',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: text }
        ],
        temperature: 0.1
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`MiMo Chat API Error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    const resultText = data.choices[0].message.content;
    return JSON.parse(resultText);
  } catch (error) {
    console.error('Error in extractContractData:', error);
    throw error;
  }
}

module.exports = {
  transcribeAudio,
  extractContractData
};
