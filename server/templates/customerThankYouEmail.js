const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getCustomerThankYouEmailTemplate = (data) => {
  const { name, service, city } = data;

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #1e293b; }
      .container { max-width: 600px; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); margin: 0 auto; border: 1px solid #e2e8f0; }
      .header { background: linear-gradient(135deg, #0F172A 0%, #111827 100%); padding: 30px; text-align: center; border-bottom: 4px solid #E11D22; }
      .logo { font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: 1px; }
      .logo span { color: #E11D22; }
      .content { padding: 35px 30px; text-align: left; line-height: 1.6; }
      .greeting { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 15px; }
      .text { font-size: 15px; color: #475569; margin-bottom: 18px; }
      .highlight-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 22px 0; }
      .highlight-box h4 { margin: 0 0 10px 0; color: #E11D22; font-size: 16px; }
      .features { list-style: none; padding: 0; margin: 0; }
      .features li { padding: 5px 0; font-size: 14px; color: #334155; }
      .features li::before { content: "✓ "; color: #10B981; font-weight: bold; }
      .cta-btn { display: inline-block; background: #E11D22; color: #ffffff !important; text-decoration: none; padding: 13px 24px; font-size: 14px; font-weight: 700; border-radius: 6px; text-align: center; margin-top: 10px; }
      .footer { background: #0f172a; padding: 22px; font-size: 13px; color: #94a3b8; text-align: center; }
      .footer a { color: #E11D22; text-decoration: none; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div class="logo">GARUDA <span>SECURITY SERVICES</span></div>
        <p style="color: #94a3b8; font-size: 13px; margin: 6px 0 0 0;">CCTV, Surveillance &amp; Integrated Security Solutions • Delhi NCR</p>
      </div>
      <div class="content">
        <div class="greeting">Hello ${escapeHtml(name)},</div>
        <p class="text">Thank you for contacting <strong>Garuda Security Services</strong> regarding <strong>${escapeHtml(service)}</strong> in <strong>${escapeHtml(city)}</strong>.</p>
        <p class="text">We have received your enquiry and our team will reach out shortly to discuss your requirements and schedule a site visit.</p>

        <div class="highlight-box">
          <h4>What You Can Expect From Us:</h4>
          <ul class="features">
            <li>8+ Years of Delhi NCR CCTV &amp; Security Deployment Experience</li>
            <li>Genuine OEM Hardware &amp; Clean Concealed Conduit Cabling</li>
            <li>On-Site Consultation, Repair Diagnostics &amp; AMC Support</li>
            <li>Dedicated Call &amp; WhatsApp Assistance (+91 87662 69731)</li>
          </ul>
        </div>

        <p class="text">Need immediate assistance?</p>
        <a href="tel:+918766269731" class="cta-btn">Call +91 87662 69731</a>
      </div>
      <div class="footer">
        © ${new Date().getFullYear()} Garuda Security Services. All Rights Reserved.<br/>
        E-70, DCM Colony, Nathupura, Delhi - 110084 • <a href="mailto:garudasecurityservices2026@gmail.com">garudasecurityservices2026@gmail.com</a><br/>
        Mon - Sun: 10:00 AM - 8:00 PM • Delhi • Noida • Greater Noida • Ghaziabad • Gurugram • Faridabad
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = getCustomerThankYouEmailTemplate;
