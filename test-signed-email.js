require('dotenv').config();
const { sendSignedContractEmail } = require('./services/email.services');

(async () => {
  console.log('Testing signed email...');
  const success = await sendSignedContractEmail({
    employer: { name: 'Test Employer', email: 'ashkan.yaghobii@gmail.com' },
    contractor: { name: 'Test Contractor', email: 'test@test.com' },
    pdfBase64: Buffer.from('%PDF-1.4\n1 0 obj\n<< /Title (Test) >>\nendobj\nxref\n0 2\n0000000000 65535 f \n0000000010 00000 n \ntrailer\n<< /Size 2 /Root 1 0 R >>\nstartxref\n49\n%%EOF').toString('base64')
  });
  console.log('Success:', success);
})();
