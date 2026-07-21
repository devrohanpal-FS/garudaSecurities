const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, default: 'Property Owner' },
    location: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    review: { type: String, required: true },
    avatar: { type: String, default: '' },
    isVerified: { type: Boolean, default: true },
    serviceUsed: { type: String, default: 'CCTV Installation' },
    videoUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
