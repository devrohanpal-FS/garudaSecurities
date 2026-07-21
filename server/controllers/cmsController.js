const Service = require('../models/Service');
const Product = require('../models/Product');
const Gallery = require('../models/Gallery');
const Testimonial = require('../models/Testimonial');
const Blog = require('../models/Blog');
const FAQ = require('../models/FAQ');
const Brand = require('../models/Brand');

// Generic helper for model CRUD
const createGenericController = (Model, name) => ({
  getAll: async (req, res) => {
    try {
      if (Model.db && Model.db.readyState === 1) {
        const items = await Model.find();
        return res.json({ success: true, count: items.length, data: items });
      }
      return res.json({ success: true, count: 0, data: [] });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
  create: async (req, res) => {
    try {
      if (Model.db && Model.db.readyState === 1) {
        const item = await Model.create(req.body);
        return res.status(201).json({ success: true, data: item });
      }
      return res.status(201).json({ success: true, data: req.body });
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
  },
  update: async (req, res) => {
    try {
      if (Model.db && Model.db.readyState === 1) {
        const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.json({ success: true, data: item });
      }
      return res.json({ success: true, data: req.body });
    } catch (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
  },
  remove: async (req, res) => {
    try {
      if (Model.db && Model.db.readyState === 1) {
        await Model.findByIdAndDelete(req.params.id);
      }
      return res.json({ success: true, message: `${name} deleted successfully` });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  },
});

module.exports = {
  servicesController: createGenericController(Service, 'Service'),
  productsController: createGenericController(Product, 'Product'),
  galleryController: createGenericController(Gallery, 'Gallery item'),
  testimonialsController: createGenericController(Testimonial, 'Testimonial'),
  blogsController: createGenericController(Blog, 'Blog post'),
  faqsController: createGenericController(FAQ, 'FAQ item'),
  brandsController: createGenericController(Brand, 'Brand'),
};
