const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, enum: ['CCTV Camera', 'NVR & DVR', 'Access Control', 'Biometric', 'Video Door Phone', 'Alarms & Sensors', 'Networking'], required: true },
    brand: { type: String, required: true },
    resolution: { type: String, default: '' },
    image: { type: String, required: true },
    description: { type: String, required: true },
    specs: [{ key: String, value: String }],
    features: [{ type: String }],
    inStock: { type: Boolean, default: true },
    popular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
