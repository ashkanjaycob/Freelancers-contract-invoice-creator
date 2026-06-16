const { generateContractPDF } = require('./services/pdf.services');

async function test() {
  try {
    const data = {
      employer_name: 'Test Employer',
      employer_national_id: '1234567890',
      contractor_name: 'Test Contractor',
      contractor_national_id: '0987654321',
      total_amount: 1000,
      deposit_amount: 200,
      remaining_amount: 800
    };
    
    console.log('Generating PDF...');
    const buffer = await generateContractPDF(data);
    console.log('PDF generated successfully! Buffer length:', buffer.length);
  } catch (err) {
    console.error('Test failed:', err);
  }
}

test();
