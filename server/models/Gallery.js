const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, enum: ['Home', 'Office', 'Commercial', 'Industrial', 'School', 'Hospital'], required: true },
    location: { type: String, required: true },
    afterImage: { type: String, required: true },
    beforeImage: { type: String, default: '' },
    description: { type: String, default: '' },
    camerasInstalled: { type: Number, default: 4 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Gallery', gallerySchema);
