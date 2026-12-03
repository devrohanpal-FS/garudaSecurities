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
      .logo { font-size: 26px; font-weight: 800; color: #ffffff; letter-spacing: 1.5px; }
      .logo span { color: #E11D22; }
      .content { padding: 35px 30px; text-align: left; line-height: 1.6; }
      .greeting { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 15px; }
      .text { font-size: 15px; color: #475569; margin-bottom: 20px; }
      .highlight-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 25px 0; }
      .highlight-box h4 { margin: 0 0 10px 0; color: #E11D22; font-size: 16px; }
      .features { list-style: none; padding: 0; margin: 0; }
      .features li { padding: 6px 0; font-size: 14px; color: #334155; }
      .features li::before { content: "✓ "; color: #10B981; font-weight: bold; }
      .cta-btn { display: inline-block; background: #E11D22; color: #ffffff !important; text-decoration: none; padding: 14px 28px; font-size: 15px; font-weight: 700; border-radius: 6px; text-align: center; margin-top: 15px; }
      .footer { background: #0f172a; padding: 25px; font-size: 13px; color: #94a3b8; text-align: center; }
      .footer a { color: #E11D22; text-decoration: none; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <div class="logo">GARUDA<span>SECURITIES</span></div>
        <p style="color: #94a3b8; font-size: 13px; margin: 5px 0 0 0;">India's Premier Enterprise Security & CCTV Expert</p>
      </div>
      <div class="content">
        <div class="greeting">Hello ${name},</div>
        <p class="text">Thank you for reaching out to <strong>GarudaSecurities</strong> regarding <strong>${service}</strong> in <strong>${city}</strong>.</p>
        <p class="text">Our Senior Security Solutions Specialist has received your request and will contact you within <strong>15 to 30 minutes</strong> for a free consultation and site inspection scheduling.</p>

        <div class="highlight-box">
          <h4>Why 5,000+ Clients Trust GarudaSecurities:</h4>
          <ul class="features">
            <li>100% Original OEM Products (Hikvision, CP Plus, Dahua, Honeywell)</li>
            <li>1-Year Comprehensive On-Site Warranty</li>
            <li>Certified Security Engineers with Same-Day Installation</li>
            <li>24x7 Dedicated Support & AMC Backup</li>
          </ul>
        </div>

        <p class="text">Need immediate assistance or emergency installation?</p>
        <a href="tel:+918766269731" class="cta-btn">📞 Call Senior Consultant (+91 87662 69731)</a>
      </div>
      <div class="footer">
        © 2026 GarudaSecurities India. All Rights Reserved.<br/>
        E-70, DCM Colony, Nathupura, Delhi - 110084 • <a href="mailto:info@garudasecurityservices.in">info@garudasecurityservices.in</a><br/>
        Mon - Sun: 10:00 AM - 8:00 PM • Delhi • Noida • Greater Noida • Ghaziabad • Gurgaon • Faridabad
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = getCustomerThankYouEmailTemplate;
