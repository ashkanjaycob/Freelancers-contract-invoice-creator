const { generateContractPDF } = require('../../services/pdf.services');

describe('PDF Service Integration', () => {
  const dummyData = {
    employer_name: 'John Doe',
    contractor_name: 'Jane Smith',
    total_amount: 5000,
    currency: 'USD',
    service_description: 'Web Development',
  };

  test('should generate PDF using default template when custom_template is absent', async () => {
    const pdfBuffer = await generateContractPDF(dummyData);
    expect(Buffer.isBuffer(pdfBuffer)).toBe(true);
    expect(pdfBuffer.length).toBeGreaterThan(1000); // Ensure it's not an empty buffer
  }, 15000); // 15 second timeout for browser launch

  test('should inject dynamic variables into custom WYSIWYG template', async () => {
    const customData = {
      ...dummyData,
      custom_template: '<p>Custom Contract for [Employer] and [Contractor] for [Amount]</p>'
    };

    const pdfBuffer = await generateContractPDF(customData);
    expect(Buffer.isBuffer(pdfBuffer)).toBe(true);
    expect(pdfBuffer.length).toBeGreaterThan(1000);
  }, 15000);
});
