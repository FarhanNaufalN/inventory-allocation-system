const { productService } = require('../container');

module.exports = {
  async list(req, res) {
    try {
      const products = await productService.list();
      res.json({ success: true, data: products });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};

