const nodemailer = require('nodemailer');
const dns = require('dns');

// Force Node.js to use IPv4. Render's free tier has broken IPv6 routing which causes ENETUNREACH when connecting to Gmail.
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('⚠️ EMAIL_USER or EMAIL_PASS is not configured in .env. Emails will not be sent.');
    return null;
  }
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const sendDraftEmail = async ({ magicLink, employer, contractor, amount }) => {
  const transporter = createTransporter();
  if (!transporter) return false;

  const mailOptions = {
    from: `"${contractor.name} via Fast-E-Contract" <${process.env.EMAIL_USER}>`,
    to: employer.email,
    cc: contractor.email,
    subject: `Action Required: New Contract from ${contractor.name}`,
    html: `
    <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
      <h2 style="color: #2c3e50;">Hello ${employer.name},</h2>
      <p>I hope you're having a great day!</p>
      <p>I have prepared the contract for our upcoming work together. The total amount for the services is <strong>$${amount}</strong>.</p>
      <p>Please take a moment to review the details and provide your digital signature using the secure link below:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${magicLink}" style="background-color: #007bff; color: white; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; font-size: 16px;">Review & Sign Contract</a>
      </div>
      <p>If the button above doesn't work, you can securely copy and paste this link into your browser:<br>
      <span style="color: #007bff;">${magicLink}</span></p>
      <p>If you have any questions or need changes made before signing, just let me know!</p>
      <p>Best regards,<br>
      <strong>${contractor.name}</strong><br>
      ${contractor.email}</p>
    </div>`
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📧 Draft email sent to ${employer.email}`);
    return true;
  } catch (error) {
    console.error('Error sending draft email:', error);
    return false;
  }
};

const sendSignedContractEmail = async ({ employer, contractor, pdfBase64 }) => {
  const transporter = createTransporter();
  if (!transporter) return false;

  const mailOptions = {
    from: `"${contractor.name} via Fast-E-Contract" <${process.env.EMAIL_USER}>`,
    to: employer.email,
    cc: contractor.email,
    subject: `✅ Contract Finalized: ${employer.name} & ${contractor.name}`,
    html: `
    <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
      <h2 style="color: #28a745;">The Contract is Signed! 🎉</h2>
      <p>Hello ${employer.name},</p>
      <p>Great news! The contract has been fully signed and finalized. A legally binding copy of the document, complete with digital signatures and security logs, is attached to this email for your records.</p>
      <p>I'm incredibly excited to get started on this project with you.</p>
      <p>Please let me know if you need anything else to process the initial deposit. Otherwise, I will be in touch shortly with our next steps!</p>
      <p>Best regards,<br>
      <strong>${contractor.name}</strong></p>
    </div>`,
    attachments: [
      {
        filename: 'Final_Contract.pdf',
        content: pdfBase64,
        encoding: 'base64',
        contentType: 'application/pdf'
      }
    ]
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📧 Final signed contract email sent to ${employer.email} and CC'd to ${contractor.email}`);
    return true;
  } catch (error) {
    console.error('Error sending signed contract email:', error);
    return false;
  }
};

module.exports = { sendDraftEmail, sendSignedContractEmail };
