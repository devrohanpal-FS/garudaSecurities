const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    city: { type: String, required: true, default: 'Delhi NCR' },
    service: { type: String, required: true, default: 'CCTV Installation' },
    budget: { type: String, default: 'Flexible' },
    propertyType: { type: String, enum: ['Residential', 'Commercial', 'Industrial', 'Corporate', 'Government'], default: 'Residential' },
    message: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['New', 'Contacted', 'Site Visit Scheduled', 'Converted', 'Closed'], default: 'New' },
    ipAddress: { type: String, default: '127.0.0.1' },
    source: { type: String, default: 'Website Landing Page' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
