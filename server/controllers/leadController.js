const Lead = require('../models/Lead');
const transporter = require('../config/nodemailer');
const getAdminLeadEmailTemplate = require('../templates/adminLeadEmail');
const getCustomerThankYouEmailTemplate = require('../templates/customerThankYouEmail');

// POST /api/leads - Create new security lead
const createLead = async (req, res) => {
  try {
    const { name, phone, email, city, service, budget, propertyType, message } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Name and Phone number are required.' });
    }

    const ipAddress = req.ip || req.headers['x-forwarded-for'] || '127.0.0.1';

    const leadData = {
      name,
      phone,
      email: email || '',
      city: city || 'Delhi NCR',
      service: service || 'CCTV Installation',
      budget: budget || 'Flexible',
      propertyType: propertyType || 'Residential',
      message: message || '',
      ipAddress,
      createdAt: new Date(),
    };

    let savedLead = null;
    try {
      if (Lead.db && Lead.db.readyState === 1) {
        savedLead = await Lead.create(leadData);
      }
    } catch (dbErr) {
      console.warn('[DB Lead Warning]: DB save skipped or failed:', dbErr.message);
    }

    // Send Admin Email Alert
    const adminMailOptions = {
      from: `"GarudaSecurities Lead Bot" <${process.env.SMTP_USER || 'no-reply@garudasecurities.com'}>`,
      to: process.env.ADMIN_EMAIL || 'info@garudasecurityservices.in',
      subject: `🚨 NEW LEAD: ${name} - ${service} (${city})`,
      html: getAdminLeadEmailTemplate(leadData),
    };

    // Send Customer Thank You Email if email provided
    if (email) {
      const customerMailOptions = {
        from: `"GarudaSecurities Team" <${process.env.SMTP_USER || 'no-reply@garudasecurities.com'}>`,
        to: email,
        subject: `Security Inspection Confirmation - GarudaSecurities`,
        html: getCustomerThankYouEmailTemplate(leadData),
      };
      
      // Fire emails asynchronously
      transporter.sendMail(customerMailOptions).catch(err => console.error('Customer Mail Error:', err.message));
    }

    transporter.sendMail(adminMailOptions).catch(err => console.error('Admin Mail Error:', err.message));

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your site visit request has been received. Our expert will call you shortly.',
      leadId: savedLead ? savedLead._id : 'lead-' + Date.now(),
    });
  } catch (error) {
    console.error('Lead creation error:', error);
    return res.status(500).json({ success: false, message: 'Server error processing lead.' });
  }
};

// GET /api/leads - Admin get all leads
const getLeads = async (req, res) => {
  try {
    if (Lead.db && Lead.db.readyState === 1) {
      const leads = await Lead.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: leads.length, data: leads });
    }
    return res.json({ success: true, count: 0, data: [], message: 'Database running in standalone mode.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/leads/:id - Update lead status
const updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (Lead.db && Lead.db.readyState === 1) {
      const lead = await Lead.findByIdAndUpdate(req.params.id, { status }, { new: true });
      return res.json({ success: true, data: lead });
    }
    return res.json({ success: true, message: 'Updated status (mock)' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/leads/:id
const deleteLead = async (req, res) => {
  try {
    if (Lead.db && Lead.db.readyState === 1) {
      await Lead.findByIdAndDelete(req.params.id);
    }
    return res.json({ success: true, message: 'Lead deleted successfully' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createLead,
  getLeads,
  updateLeadStatus,
  deleteLead,
};
