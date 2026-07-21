const nodemailer = require('nodemailer');

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT == 465,
      auth: { user, pass },
    });
  }

  // Fallback dev transporter log-only
  return {
    sendMail: async (mailOptions) => {
      console.log('----------------------------------------------------');
      console.log('[DEV MAIL SENDER] Mock Email Triggered:');
      console.log(`To: ${mailOptions.to}`);
      console.log(`Subject: ${mailOptions.subject}`);
      console.log('----------------------------------------------------');
      return { messageId: 'mock-mail-id-' + Date.now() };
    },
  };
};

const transporter = createTransporter();

module.exports = transporter;
