const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getAdminLeadEmailTemplate = (data) => {
  const {
    name,
    phone,
    email,
    city,
    service,
    propertyType,
    message,
    sourcePage,
    createdAt,
  } = data;

  const formattedDate = new Date(createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px; color: #1e293b; }
      .container { max-width: 650px; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); margin: 0 auto; border: 1px solid #e2e8f0; }
      .header { background: linear-gradient(135deg, #0F172A 0%, #111827 100%); padding: 25px 30px; text-align: left; border-bottom: 4px solid #E11D22; }
      .logo { font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: 0.8px; }
      .logo span { color: #E11D22; }
      .badge { background: #E11D22; color: #ffffff; font-size: 11px; padding: 4px 10px; border-radius: 20px; font-weight: 700; text-transform: uppercase; float: right; }
      .content { padding: 30px; }
      .title { font-size: 18px; font-weight: 700; color: #0f172a; margin-bottom: 20px; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; }
      .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
      .table td { padding: 11px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; vertical-align: top; }
      .table td.label { font-weight: 600; color: #64748b; width: 35%; background: #f8fafc; }
      .table td.value { font-weight: 600; color: #0f172a; }
      .message-box { background: #f8fafc; border-left: 4px solid #2563EB; padding: 15px; border-radius: 4px; font-size: 14px; margin-top: 15px; white-space: pre-wrap; }
      .footer { background: #f8fafc; padding: 15px 30px; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <span class="badge">New Enquiry</span>
        <div class="logo">GARUDA <span>SECURITY SERVICES</span></div>
      </div>
      <div class="content">
        <div class="title">New Customer Enquiry – Garuda Security Services</div>
        <table class="table">
          <tr><td class="label">Customer Name</td><td class="value">${escapeHtml(name)}</td></tr>
          <tr><td class="label">Phone Number</td><td class="value"><a href="tel:${escapeHtml(phone)}" style="color: #E11D22; text-decoration: none;">${escapeHtml(phone)}</a></td></tr>
          <tr><td class="label">Email Address</td><td class="value">${email ? escapeHtml(email) : 'Not provided'}</td></tr>
          <tr><td class="label">City / Location</td><td class="value">${escapeHtml(city)}</td></tr>
          <tr><td class="label">Property Type</td><td class="value">${escapeHtml(propertyType)}</td></tr>
          <tr><td class="label">Required Service</td><td class="value" style="color: #2563EB;">${escapeHtml(service)}</td></tr>
          <tr><td class="label">Enquiry Timestamp</td><td class="value">${escapeHtml(formattedDate)} IST</td></tr>
          <tr><td class="label">Website Source Page</td><td class="value">${escapeHtml(sourcePage || '/')}</td></tr>
        </table>
        <div class="message-box">
          <strong>Project Description:</strong><br/>
          ${message ? escapeHtml(message) : 'No additional project description provided.'}
        </div>
      </div>
      <div class="footer">
        Garuda Security Services • https://garudasecurityservices.in/ • Lead Notification
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = getAdminLeadEmailTemplate;
