const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    city: { type: String, required: true, default: 'Delhi' },
    service: { type: String, required: true, default: 'CCTV Camera Installation' },
    budget: { type: String, default: 'Flexible' },
    propertyType: {
      type: String,
      enum: [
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
      ],
      default: 'Home',
    },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Site Visit Scheduled', 'Converted', 'Closed'],
      default: 'New',
    },
    ipAddress: { type: String, default: '127.0.0.1' },
    source: { type: String, default: 'Website Enquiry Form' },
    sourcePage: { type: String, default: '/' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
