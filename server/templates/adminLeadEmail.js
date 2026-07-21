const getAdminLeadEmailTemplate = (data) => {
  const { name, phone, email, city, service, budget, propertyType, message, ip, createdAt } = data;
  
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #1e293b; }
      .container { max-width: 650px; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); margin: 0 auto; border: 1px solid #e2e8f0; }
      .header { background: linear-gradient(135deg, #0F172A 0%, #111827 100%); padding: 25px 30px; text-align: left; border-bottom: 4px solid #E11D22; }
      .logo { font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: 1px; }
      .logo span { color: #E11D22; }
      .badge { background: #E11D22; color: #ffffff; font-size: 11px; padding: 4px 10px; border-radius: 20px; font-weight: 700; text-transform: uppercase; float: right; }
      .content { padding: 30px; }
      .title { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 20px; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; }
      .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
      .table td { padding: 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
      .table td.label { font-weight: 600; color: #64748b; width: 35%; background: #f8fafc; }
      .table td.value { font-weight: 600; color: #0f172a; }
      .message-box { background: #f8fafc; border-left: 4px solid #2563EB; padding: 15px; border-radius: 4px; font-style: italic; font-size: 14px; margin-top: 15px; }
      .footer { background: #f8fafc; padding: 15px 30px; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <span class="badge">New Lead Alert</span>
        <div class="logo">GARUDA<span>SECURITIES</span></div>
      </div>
      <div class="content">
        <div class="title">🚨 New Site Visit / Quote Request Received</div>
        <table class="table">
          <tr><td class="label">Customer Name</td><td class="value">${name}</td></tr>
          <tr><td class="label">Phone Number</td><td class="value"><a href="tel:${phone}" style="color: #E11D22; text-decoration: none;">${phone}</a></td></tr>
          <tr><td class="label">Email Address</td><td class="value">${email || 'N/A'}</td></tr>
          <tr><td class="label">City / Location</td><td class="value">${city}</td></tr>
          <tr><td class="label">Service Requested</td><td class="value" style="color: #2563EB;">${service}</td></tr>
          <tr><td class="label">Property Type</td><td class="value">${propertyType}</td></tr>
          <tr><td class="label">Budget Estimate</td><td class="value">${budget || 'Flexible'}</td></tr>
          <tr><td class="label">Timestamp</td><td class="value">${new Date(createdAt || Date.now()).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td></tr>
          <tr><td class="label">Client IP</td><td class="value">${ip || '127.0.0.1'}</td></tr>
        </table>
        ${message ? `<div class="message-box"><strong>Client Message:</strong><br/>"${message}"</div>` : ''}
      </div>
      <div class="footer">
        Automated Security Lead Engine • GarudaSecurities CRM Integration • Confidential
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = getAdminLeadEmailTemplate;
