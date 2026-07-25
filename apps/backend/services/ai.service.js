const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the Gemini API client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

async function extractContractData(userInput) {
  try {
    // We use gemini-1.5-flash because it is extremely fast and cost-effective for data extraction
    const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" });

    // The prompt instructs the AI to return strictly a JSON object
    const prompt = `
      You are an expert data extraction assistant. Extract the contract details from the following text.
      Return ONLY a valid JSON object with the following structure. Do not include markdown formatting, backticks, or any extra text.

      {
        "clientName": "extracted full name",
        "clientEmail": "extracted email address",
        "serviceName": "extracted service or product name",
        "totalAmount": extracted number (only the numeric value)
      }

      Text to analyze: "${userInput}"
    `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    let textResult = response.text();
    
    // Clean up the string just in case the AI adds markdown like \`\`\`json ... \`\`\`
    textResult = textResult.replace(/```json|```/g, '').trim();
    
    return JSON.parse(textResult);

  } catch (error) {
    console.error('AI Processing Error:', error);
    throw new Error('Failed to process data with Google AI');
  }
}

module.exports = { extractContractData };