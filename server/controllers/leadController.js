const Lead = require('../models/Lead');
const { createTransporter, isSmtpConfigured } = require('../config/nodemailer');
const getAdminLeadEmailTemplate = require('../templates/adminLeadEmail');
const getCustomerThankYouEmailTemplate = require('../templates/customerThankYouEmail');

const ALLOWED_PROPERTY_TYPES = new Set([
  'Home',
  'Office',
  'Warehouse',
  'Factory',
  'School / College',
  'Hospital',
  'Housing Society',
  'Retail Store',
  'Other',
  'Residential',
  'Commercial',
  'Industrial',
  'Corporate',
  'Government',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const recentSubmissions = new Map();

const normalizeIndianMobile = (raw = '') => {
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
};

const cleanupRecentMap = (now) => {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
};

// POST /api/leads - Create new security enquiry and deliver email
const createLead = async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot anti-spam check
    if (String(body.website || body.honeypot || '').trim() !== '') {
      return res.status(400).json({
        success: false,
        message: 'Invalid submission detected.',
      });
    }

    const name = String(body.name || '').trim();
    const rawPhone = String(body.phone || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const city = String(body.city || '').trim();
    const service = String(body.service || '').trim();
    const propertyType = String(body.propertyType || '').trim();
    const message = String(body.message || '').trim();
    const budget = String(body.budget || 'Flexible').trim();
    const sourcePage = String(body.sourcePage || '/').trim().slice(0, 200);
    const requireEmail = Boolean(body.requireEmail);

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid full name (2 to 100 characters).',
      });
    }

    const mobile10 = normalizeIndianMobile(rawPhone);
    if (!/^[6-9]\d{9}$/.test(mobile10)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid 10-digit Indian mobile number.',
      });
    }

    if (requireEmail && !email) {
      return res.status(400).json({
        success: false,
        message: 'Email address is required.',
      });
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    if (!city || city.length > 80) {
      return res.status(400).json({
        success: false,
        message: 'Please select or enter your city / location.',
      });
    }

    if (!propertyType || !ALLOWED_PROPERTY_TYPES.has(propertyType)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid property type.',
      });
    }

    if (!service || service.length > 120) {
      return res.status(400).json({
        success: false,
        message: 'Please select the service required.',
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: 'Project description cannot exceed 2000 characters.',
      });
    }

    const now = Date.now();
    cleanupRecentMap(now);
    const dedupeKey = `${mobile10}|${service.toLowerCase()}`;
    const lastSentAt = recentSubmissions.get(dedupeKey);
    if (lastSentAt && now - lastSentAt < DUPLICATE_WINDOW_MS) {
      return res.status(429).json({
        success: false,
        message: 'Your enquiry for this service was already received. Please wait a couple of minutes or call +91 87662 69731.',
      });
    }

    if (!isSmtpConfigured()) {
      console.error('[Lead Email Error]: SMTP credentials are not configured on the server.');
      return res.status(503).json({
        success: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Online enquiry delivery is currently unavailable. Please call or WhatsApp +91 87662 69731 directly.',
      });
    }

    const transporter = createTransporter();
    if (!transporter) {
      return res.status(503).json({
        success: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Online enquiry delivery is currently unavailable. Please call or WhatsApp +91 87662 69731 directly.',
      });
    }

    const formattedPhone = `+91 ${mobile10}`;
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || '127.0.0.1';
    const createdAt = new Date();

    const leadData = {
      name,
      phone: formattedPhone,
      email,
      city,
      service,
      budget,
      propertyType,
      message,
      sourcePage,
      ipAddress,
      createdAt,
    };

    const contactRecipient =
      (process.env.CONTACT_EMAIL || '').trim() ||
      (process.env.ADMIN_EMAIL || '').trim() ||
      'garudasecurityservices2026@gmail.com';

    const smtpFrom = (process.env.SMTP_USER || '').trim();

    const adminMailOptions = {
      from: `"Garuda Security Services Website" <${smtpFrom}>`,
      to: contactRecipient,
      ...(email ? { replyTo: email } : {}),
      subject: 'New Customer Enquiry – Garuda Security Services',
      html: getAdminLeadEmailTemplate(leadData),
    };

    try {
      await transporter.sendMail(adminMailOptions);
    } catch (mailErr) {
      console.error(
        '[Lead Email Delivery Error]:',
        mailErr && mailErr.code ? `${mailErr.code}: ${mailErr.message}` : mailErr.message
      );
      return res.status(502).json({
        success: false,
        code: 'EMAIL_DELIVERY_FAILED',
        message:
          'Unable to send your enquiry right now. Please call or WhatsApp +91 87662 69731 directly.',
      });
    }

    recentSubmissions.set(dedupeKey, now);

    // Optional customer acknowledgement email (does not fail confirmed lead delivery if customer email bounces)
    if (email) {
      const customerMailOptions = {
        from: `"Garuda Security Services" <${smtpFrom}>`,
        to: email,
        subject: 'Enquiry Received – Garuda Security Services',
        html: getCustomerThankYouEmailTemplate(leadData),
      };
      transporter.sendMail(customerMailOptions).catch((err) => {
        console.warn('[Customer Confirmation Email Warning]:', err && err.code ? err.code : err.message);
      });
    }

    let savedLead = null;
    try {
      if (Lead.db && Lead.db.readyState === 1) {
        savedLead = await Lead.create(leadData);
      }
    } catch (dbErr) {
      console.warn('[DB Lead Warning]: Lead DB save skipped:', dbErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been sent to our team. We will contact you shortly.',
      leadId: savedLead ? savedLead._id : `enq-${now}`,
    });
  } catch (error) {
    console.error('[Lead Controller Error]:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Unexpected server error while processing your enquiry. Please call +91 87662 69731.',
    });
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
