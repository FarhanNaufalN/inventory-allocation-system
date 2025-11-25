const { stockService } = require('../container');

module.exports = {
  async list(req, res) {
    try {
      const stocks = await stockService.list();
      res.json({ success: true, data: stocks });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};

