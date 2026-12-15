const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const { createLead, getLeads, updateLeadStatus, deleteLead } = require('../controllers/leadController');
const {
  servicesController,
  productsController,
  galleryController,
  testimonialsController,
  blogsController,
  faqsController,
  brandsController,
} = require('../controllers/cmsController');
const { login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { isSmtpConfigured } = require('../config/nodemailer');

const leadSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiry attempts from your connection. Please wait a few minutes or call +91 87662 69731.',
  },
});

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Garuda Security Services API Engine',
    emailConfigured: isSmtpConfigured(),
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Lead Routes
router.post('/leads', leadSubmissionLimiter, createLead);
router.get('/leads', protect, getLeads);
router.put('/leads/:id', protect, updateLeadStatus);
router.delete('/leads/:id', protect, deleteLead);

// Auth Routes
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);

// CMS Routes Helper
const bindCmsRoutes = (path, controller) => {
  router.get(`/${path}`, controller.getAll);
  router.post(`/${path}`, protect, controller.create);
  router.put(`/${path}/:id`, protect, controller.update);
  router.delete(`/${path}/:id`, protect, controller.remove);
};

bindCmsRoutes('services', servicesController);
bindCmsRoutes('products', productsController);
bindCmsRoutes('gallery', galleryController);
bindCmsRoutes('testimonials', testimonialsController);
bindCmsRoutes('blogs', blogsController);
bindCmsRoutes('faqs', faqsController);
bindCmsRoutes('brands', brandsController);

module.exports = router;
