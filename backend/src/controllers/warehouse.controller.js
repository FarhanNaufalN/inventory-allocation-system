const { warehouseService } = require('../container');

module.exports = {
  async list(req, res) {
    try {
      const warehouses = await warehouseService.list();
      res.json({ success: true, data: warehouses });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },
};

